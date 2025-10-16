import json, logging, shutil, subprocess, os, re, operator, psutil, stat, pwd, grp
from pathlib import Path
from . import constants
from .mdatp import mdatp
from .utils import TempDirectoryManager, command_exists, run_with_output,\
        is_newer_kernel, get_distro_info, LinuxPackageVersionExtractor, \
        get_disk_space, get_memory, get_cpu_cores, \
        get_permission_string, get_owner_and_group
from .connectivity_test import perform_test

log = logging.getLogger(constants.LOGGER_NAME)

class InstallationReport:
    def get_mdatp_version(self):
        if command_exists("mdatp") is False:
            return False, None, "Not installed"

        mdatp_version = mdatp.get_version()
        if mdatp_version is None:
            install_log_file = os.path.join(constants.LOG_DIR[constants.LINUX_PLATFORM], 'install.log')
            if os.path.exists(install_log_file):
                install_log = open(install_log_file, 'r').read()
                package_version_pattern = r"Package version = (.*)\n"
                package_versions = re.findall(package_version_pattern, install_log)
                if package_versions and len(package_versions) >= 1:
                    return False, package_versions[-1], "Service not running"
            return False, None, "Service not running"

        return True, mdatp_version, None

    def check_minimum_agent_support(self, minimum_version):
        is_usable, current_version, error = self.get_mdatp_version()
        if is_usable:
            # Split version strings into list of integers
            min_ver = list(map(int, minimum_version.split('.')))[1]
            cur_ver = list(map(int, current_version.split('.')))[1]

            # Compare version numbers
            return cur_ver >= min_ver
        else:
            return None

    def fill_ebpf_support_info(self, distro, distro_status):

        if distro_status['is_supported']:
            if 'minimum_kernel_for_ebpf' in distro:
                #ebpf_supported = packaging.version.Version(distro_status['kernel_version']) >= distro['minimum_kernel_for_ebpf']
                ebpf_supported = is_newer_kernel(distro_status['kernel_version'], distro['minimum_kernel_for_ebpf'])
                distro_status['ebpf']['is_supported'] = ebpf_supported
                distro_status['ebpf']['reason'] = None if ebpf_supported else f"Minimum kernel version to support ebpf for this distro is {distro['minimum_kernel_for_ebpf']}"
            else:
                distro_status['ebpf']['is_supported'] = False
                distro_status['ebpf']['reason'] = f"eBPF is not supported for this distro."

    def get_supported_distro_status(self):
        """Load supported distributions from a JSON file."""
        distro_status = {
                'is_supported' : None,
                'reason' : None,
                'name': None,
                'version_id' : None,
                'kernel_version' : None,
                'ebpf' : {
                    'is_supported' : None,
                    'reason' : None
                    }
                }
        try:
            with open(constants.SUPPORTED_DISTROS_FILE_PATH, 'r') as f:
                supported_distros = json.load(f)
        except FileNotFoundError:
            log.error(f'  Supported distros file not found: {constants.SUPPORTED_DISTROS_FILE_PATH}')
            return distro_status
        except json.JSONDecodeError as e:
            log.error(f'  Error decoding JSON from supported distros file: {e}')
            return distro_status
        except Exception as e:
            log.error(f'  Error parsing supported distro file: {e}')
            return distro_status

        distro_info = get_distro_info()
        distro_name = distro_info.get('NAME', None)
        distro_id = distro_info.get('ID', None)
        version_id = distro_info.get('VERSION_ID', None)

        if distro_name is None or distro_id is None or version_id is None:
            log.error(f"  Error retrieving distro information")
            return distro_status

        distro_version = version_id.split('.')
        major_version = int(distro_version[0]) if len(distro_version) > 0 else 0
        minor_version = int(distro_version[1]) if len(distro_version) > 1 else 0

        """Check if the given distro and version are supported on installed MDE version."""
        if distro_id in supported_distros['distros']:
            specific_distro_config = sorted(supported_distros['distros'][distro_id],
                                              key=lambda item: float(item["exact_version"]) if item["exact_version"] is not None else float(item["minimum_version"]["version"]),
                                              reverse=True)
            current_kernel_version = self.get_kernel_version()
            distro_status['kernel_version'] = current_kernel_version
            for distro in specific_distro_config:
                minimum_version = distro['minimum_version']
                exact_version = distro['exact_version']
                minimum_agent_version = distro['minimum_agent_version']

                if minimum_agent_version is None:
                    minimum_agent_version = "1.0.0"

                if exact_version is not None:
                    supported_distros_version = exact_version.split('.')
                elif minimum_version is not None:
                    supported_distros_version = minimum_version['version'].split('.')
                else:
                    continue

                supported_major_version = int(supported_distros_version[0]) if len(supported_distros_version) > 0 else 0
                supported_minor_version = int(supported_distros_version[1]) if len(supported_distros_version) > 1 else 0

                if exact_version is not None:
                    if supported_major_version == major_version:
                        distro_status['name'] = distro_name
                        distro_status['version_id'] = version_id
                        if supported_minor_version == minor_version:
                            agent_supported = self.check_minimum_agent_support(minimum_agent_version)
                            if (agent_supported is not None) and (agent_supported is False):
                                distro_status['is_supported'] = False
                                distro_status['reason'] = f"Minimum MDE agent version {minimum_agent_version} required for {distro_name} {version_id}"
                            else:
                                distro_status['is_supported'] = True
                        else:
                            distro_status['is_supported'] = False
                            distro_status['reason'] = f"Only version {exact_version} is supported for {distro_name} {major_version}"

                        if distro_status['is_supported']:
                            self.fill_ebpf_support_info(distro, distro_status)

                        return distro_status
                    else:
                        continue

                if minimum_version is not None:
                    support_higher_major_version = minimum_version['check_higher_major_version']
                    distro_status['name'] = distro_name
                    distro_status['version_id'] = version_id
                    if major_version == supported_major_version:
                        if minor_version >= supported_minor_version:
                            agent_supported = self.check_minimum_agent_support(minimum_agent_version)
                            if (agent_supported is not None) and (agent_supported is False):
                                distro_status['is_supported'] = False
                                distro_status['reason'] = f"Minimum MDE agent version {minimum_agent_version} required for {distro_name} {version_id}"
                            else:
                                distro_status['is_supported'] = True
                        else:
                            continue

                        if distro_status['is_supported']:
                            self.fill_ebpf_support_info(distro, distro_status)

                        return distro_status
                    elif major_version > supported_major_version:
                        if support_higher_major_version is True:
                            agent_supported = self.check_minimum_agent_support(minimum_agent_version)
                            if (agent_supported is not None) and (agent_supported is False):
                                distro_status['is_supported'] = False
                                distro_status['reason'] = f"Minimum MDE agent version {minimum_agent_version} required for {distro_name} {version_id}"
                            else:
                                distro_status['is_supported'] = True

                            if distro_status['is_supported']:
                                self.fill_ebpf_support_info(distro, distro_status)

                            return distro_status
                        else:
                            continue
                    else:
                        continue

            distro_status['is_supported'] = False
            distro_status['reason'] = f"{distro_name} version {version_id} is not supported"
        else:
            distro_status['is_supported'] = False
            distro_status['reason'] = f"{distro_name} is not supported"
        return distro_status

    def get_kernel_version(self):
        kernel_version = run_with_output('uname -r')
        return kernel_version

    def get_fanotify_kernel_flags(self):
        kernel_version = self.get_kernel_version()
        if not kernel_version:
            log.error('Failed to get kernel version.Wont be able to get FANOTIFY kernel flags')
            return None

        kernel_config_file = f'/boot/config-{kernel_version}'
        if not os.path.exists(kernel_config_file):
            log.error(f'Kernel config file not found: {kernel_config_file}')
            return None

        kernel_config = map(lambda x: x.strip(), open(kernel_config_file, 'r').readlines())
        fanotify_flags = dict(map(lambda x: x.split('='), filter(lambda x : 'FANOTIFY' in x.split('=')[0], kernel_config)))

        return fanotify_flags

    def check_supported_filesystems(self):
        """List supported filesystems."""
        def get_mounted_filesystems():
            mounted_filesystems = []
            with open('/proc/mounts', 'r') as f:
                for line in f:
                    parts = line.split()
                    if len(parts) >= 3:
                        mount_point = parts[1]
                        fs_type = parts[2]
                        mounted_filesystems.append({'mount_point': mount_point, 'fs_type':fs_type})
            return mounted_filesystems
        mountpoints = get_mounted_filesystems()
        mnt_support = {
                'rtp_with_custom_scan' : [],
                'rtp' : [],
                'not_supported_by_MDE' : [],
        }

        for mnt in mountpoints:
            if mnt['fs_type'] in constants.RTP_WITH_CUSTOM_SCAN:
                mnt_support['rtp_with_custom_scan'].append(mnt)
            elif mnt['fs_type'] in constants.RTP_FILESYSTEMS:
                mnt_support['rtp'].append(mnt)
            else:
                mnt_support['not_supported_by_MDE'].append(mnt)
        return mnt_support

    def check_min_requirement(self, args):
        min_req = {}
        min_req['disk_space'] = get_disk_space()
        min_req['memory'] = get_memory()
        min_req['cpu_cores'] = get_cpu_cores()
        min_req['filesystem'] = self.check_supported_filesystems()

        min_req['disk_space']['min_required_gb'] = 2
        min_req['memory']['min_required_gb'] = 1
        min_req['cpu_cores']['min_required_cores'] = 1

        min_req_satisfied = True
        reason = ""

        if min_req['disk_space'] and min_req['disk_space']['free_gb'] < min_req['disk_space']['min_required_gb']:
            min_req_satisfied = False
            reason += f"{' '*30}=> Available disk space [{min_req['disk_space']['free_gb']}GB] is less than minimum required [{min_req['disk_space']['min_required_gb']}GB].\n"

        if min_req['cpu_cores'] and min_req['cpu_cores']['count'] < min_req['cpu_cores']['min_required_cores']:
            min_req_satisfied = False
            reason += f"{' '*30}=> The total number of cores [{min_req['cpu_cores']['count']}] is less than minimum required [{min_req['cpu_cores']['min_required_cores']}].\n"

        if min_req['memory'] and min_req['memory']['available_gb'] < min_req['memory']['min_required_gb']:
            min_req_satisfied = False
            reason += f"{' '*30}=> Available total memory [{min_req['memory']['available_gb']}GB] is less than minimum required [{min_req['memory']['min_required_gb']}GB].\n"

        if not min_req_satisfied:
            log.error(f"Min requirement for running MDE didn't meet. Reason:\n{reason}")

        return min_req

    def check_dependency_deb(self, package):
        """
        Check if a Debian package is installed and matches the required version.
        """
        return run_with_output("dpkg-query -W -f=${Version} " + package, verbose=False)

    def check_dependency_rpm(self, package):
        """
        Check if a RMP package is installed and matches the required version.
        """
        return run_with_output("rpm -q " + package, verbose=False)

    def fetch_version_comparator(self, version_string):
        tokens = version_string.split(':')
        if len(tokens) != 2:
            return None, None
        comparator_str = tokens[0].strip()
        comparators = {
            'greater_than' : operator.gt,
            'greater_equal' : operator.ge,
            'less_than': operator.lt,
            'less_than_equal': operator.le
        }
        comparator = comparators.get(comparator_str, None)
        return comparator, tokens[1].strip()

    def validate_commmand(self, commands):
        dep_satisfied = True
        commands_report = {}
        for x in commands:
            commands_report[x] = command_exists(x)
            dep_satisfied = commands_report[x] and dep_satisfied
        return commands_report, dep_satisfied

    def validate_package(self, dep, package, search_function, required_package_version, package_version_comparator):
        package_info = search_function(package)
        if required_package_version and package_version_comparator:
            version_satisfied = False
            current_version = None
            if package_info:
                version_extractor = getattr(LinuxPackageVersionExtractor, dep['version_extractor'])
                current_version = version_extractor(package_info)
                version_satisfied = package_version_comparator(float(current_version), float(required_package_version))
            dep['found'] = version_satisfied
            dep['version_found'] = package_info
            return dep, version_satisfied
        else:
            return {'name': package, 'found': package_info != None, 'version_found':package_info}, package_info != None

    def validate_dependency(self, deps, search_function, mdatp_version):
        packages = []
        dep_satisfied = True
        for x in deps:
            package = x['name'] if 'name' in x else x
            package_version_comparator, required_package_version = self.fetch_version_comparator(x['package_version']) if 'package_version' in x else (None, None)
            mdatp_version_comparator, required_mdatp_version = self.fetch_version_comparator(x['mdatp_version']) if 'mdatp_version' in x else (None, None)
            commands = x['commands'] if 'commands' in x else None

            if mdatp_version_comparator and required_mdatp_version:
                if not mdatp_version_comparator(int(mdatp_version.replace('.', '')), int(required_mdatp_version.replace('.', ''))):
                    continue

            if commands:
                commands_report, command_satisfied = self.validate_commmand(commands)
                dep_satisfied =  command_satisfied and dep_satisfied
                packages.append({'commands' : commands_report})
                continue

            package_report, package_satisified = self.validate_package(x, package, search_function, required_package_version, package_version_comparator)
            packages.append(package_report)
            dep_satisfied = package_satisified and dep_satisfied
        return dep_satisfied, packages

    def get_dependency_status(self):
        distro_info = get_distro_info()
        distro_name = distro_info.get('NAME', None)
        distro_id = distro_info.get('ID', None)
        version_id = distro_info.get('VERSION_ID', None)

        is_usable, mdatp_version, error = self.get_mdatp_version()
        if mdatp_version is None:
            return None

        external_deps = None
        try:
            with open(constants.EXTERNAL_DEPENDENCY_FILE_PATH, 'r') as f:
                external_deps = json.load(f)
        except FileNotFoundError:
            log.error(f'  External dependency file not found: {constants.EXTERNAL_DEPENDENCY_FILE_PATH}')
            return None
        except json.JSONDecodeError as e:
            log.error(f'  Error decoding JSON from external dependency file: {e}')
            return None
        except Exception as e:
            log.error(f'  Error parsing external dependency file: {e}')
            return None

        dep_report = {}
        min_satisfied = False
        distro_type = None
        search_function = None

        if distro_id in ['ubuntu', 'debian']:
            distro_type = 'deb'
            search_function = self.check_dependency_deb
        elif distro_id in ['rhel', 'centos', 'sles', 'fedora', 'rocky', 'almalinux', 'mariner', 'ol', 'azurelinux']:
            distro_type = 'rpm'
            search_function = self.check_dependency_rpm
        else:
            log.error(f'Unsupported distro: {distro_name}. Will not collect external library ...')
            return None

        dep_satified, min_report = self.validate_dependency(external_deps[distro_type], search_function, mdatp_version)
        dep_report['satisfied'] = dep_satified
        dep_report[distro_type] = min_report

        return dep_report

    def get_connectivity_status(self, args):
        log.info('  Running connectivity test')
        is_usable, mdatp_version, error = self.get_mdatp_version()

        if not is_usable:
            args_dict = vars(args)
            geo = args_dict.get('geo', None)
            onboarding_script = args_dict.get('onboarding_script', None)
            if error == "Service not running":
                if not (geo or onboarding_script):
                    if os.path.exists(constants.ONBOARDING_JSON[constants.LINUX_PLATFORM]):
                        onboarding_script = constants.ONBOARDING_JSON[constants.LINUX_PLATFORM]
            if geo or onboarding_script:
                log.warn(f'   Can\'t use MDE connectivity test as {error}. Running manual test')
                try:
                    manual_test = perform_test(geo, onboarding_script)
                    return manual_test
                except Exception as e:
                    log.error(f"Error during connectivity test: {e}")
                    return None
            elif args.installation:
                message = '--geo or --onboarding-script required for connectivity test when mdatp is not installed or service is down. Aborting connectivity test ...'
                log.warn(message)
                return message
            else:
                return None
        else:
            cli_test = mdatp.run_connectivity_test()
            if not cli_test:
                log.error("MDE connectivity test returned no results.")
                return None
            results = cli_test.split('\n')
            final_result = {}
            for x in results:
                x = x.strip()
                if not x:
                    continue
                log.info(f'   {x}')
                groups = re.match(r'Testing connection with (.*?) ...', x)
                if groups:
                    final_result[groups.group(1)] = x
            return final_result

    def detect_within_support_window(self):
        is_usable, mdatp_version, error = self.get_mdatp_version()
        if not mdatp_version:
            return None

        distro_info = get_distro_info()
        distro_name = distro_info.get('NAME', None)
        distro_id = distro_info.get('ID', None)
        version_id = distro_info.get('VERSION_ID', None)

        pkg_manager = None
        search_command = None
        if distro_id in ['debian', 'ubuntu']:
            pkg_manager = 'apt'
            search_command='apt -y policy mdatp'
        elif distro_id in ['rhel', 'centos', 'ol', 'fedora', 'amzn', 'almalinux', 'rocky']:
            pkg_manager = 'yum'
            search_command='yum -y -v list mdatp --showduplicates'
        elif distro_id in ['mariner']:
            pkg_manager = 'dnf'
            search_command='dnf -y search --showduplicates mdatp -y'
        elif distro_id in ['sles']:
            pkg_manager = 'sles'
            search_command='zypper search -s mdatp -y'
        else:
            return None

        search_output =  run_with_output(search_command)

        if search_output:
            version_pattern = r'101.\d{5}\.\d{4}'
            versions_str = re.findall(version_pattern, search_output)
            if not versions_str:
                log.error('Unable to get the list of available MDE versions')
                return None
            versions = sorted(set(map(lambda x : int(x.replace('.', '')), versions_str)), reverse=True)[:constants.LINUX_SUPPORTED_VERSIONS]
            current_version = int(mdatp_version.replace('.', ''))
            report = {'is_supported': current_version in versions}
            if not report['is_supported']:
                report['minimum_supported_version'] = str(versions[-1])[:3] +'.' + str(versions[-1])[3:3+5] + '.' + str(versions[-1])[3+5:]
            return report
        else:
            log.error('Unable to get the list of available MDE versions')
            return None

    def capture_mde_health(self):
        is_usable, mdatp_version, error = self.get_mdatp_version()
        if is_usable:
            health_report_str = mdatp.health_data(as_json=True)
            try:
                return json.loads(health_report_str)
            except Exception as e:
                log.error(f'Error while collecting MDE health: {e}')
                return None
        return None

    def match_owner_group(self, key, val, minimum_permission, report):
        reason = ""
        if key in minimum_permission:
            required = minimum_permission[key]
            if not val:
                report['satisfies'] = False
                reason+= f" Couldn't get {key}."
            else:
                report[f'{key}_current'] = val
                if val.lower() == required.lower():
                    report['satisfies'] &= True
                else:
                    report[f'{key}_required'] = required
                    report['satisfies'] = False
                    reason = f" {key} didn't match."
        else:
            report[f'{key}_current'] = val
            report['satisfies'] &= True

        return reason

    def match_permission(self, current_permission_str, minimum_permission, report):
        reason = ""
        required = minimum_permission["perm"]
        if current_permission_str:
            current_permission_oct = int(current_permission_str, 8)
            minimum_permission_oct = int(str(required), 8)
            report['perm_current'] = int(current_permission_str)
            report['perm_required'] = required
            if (current_permission_oct & minimum_permission_oct) == minimum_permission_oct:
                report['satisfies'] &= True
            else:
                report['satisfies'] &= False
                reason += " Permission didn't match."
        else:
            report['satisfies'] &= False
            reason += " Couldn't get permission."
        return reason

    def verify_permission_owner(self, path, minimum_permission):
        """
        Verify if the file/directory permissions match the expected ones from the JSON input.
        """

        report = {
            "satisfies" : True,
        }

        reason = ""

        if os.path.exists(path):
            owner, group = get_owner_and_group(path)

            reason += self.match_owner_group('owner', owner, minimum_permission, report)
            reason += self.match_owner_group('group', group, minimum_permission, report)

            current_permission_str = get_permission_string(path)
            reason+=self.match_permission(current_permission_str, minimum_permission, report)
        else:
            report['satisfies'] &= False
            reason += "Path not found"

        if reason:
            report['reason'] = reason
        return report

    def capture_folder_hierarchy_perm(self, folder, minimum_permission, perm_report):
        satisfies = True
        folder_path = Path(folder)

        # Capture folder permissions of the given folder
        report = self.verify_permission_owner(str(folder_path), minimum_permission)
        satisfies &= report['satisfies']
        perm_report[str(folder_path)] = report

        # Capture folder permissions of parent directories
        for parent_path in folder_path.parents:
            if parent_path == Path('/'):
                continue
            report = self.verify_permission_owner(str(parent_path), minimum_permission)
            satisfies &= report['satisfies']
            perm_report[str(parent_path)] = report

        return satisfies

    def capture_folder_perm(self):
        is_usable, mdatp_version, error = self.get_mdatp_version()
        if not mdatp_version:
            return None

        required_folder_perm = {}
        try:
            with open(constants.FOLDER_PERM_FILE_PATH, 'r') as f:
                required_folder_perm = json.load(f)
        except FileNotFoundError:
            log.error(f'  Folder perm file not found: {constants.FOLDER_PERM_FILE_PATH}')
            return None
        except json.JSONDecodeError as e:
            log.error(f'  Error decoding JSON from folder perm file: {e}')
            return None
        except Exception as e:
            log.error(f'  Error parsing folder perm file: {e}')
            return None

        perm_report = {}
        satisfies = True
        for path, expected_perm in required_folder_perm.items():
            # Prepend BASE_DIR only if the path does not start with '/'
            full_path = path if path.startswith('/') else os.path.join(constants.BASE_DIR, path)
            if expected_perm.get('optional', False) and not os.path.exists(full_path):
                continue

            report = self.verify_permission_owner(full_path, expected_perm)
            satisfies &= report['satisfies']
            perm_report[full_path] = report

        # Capture folder permissions of Custom Installation Path
        if constants.BASE_DIR != '/':
            min_perm = {"perm" : "001"}
            satisfies &= self.capture_folder_hierarchy_perm(constants.BASE_DIR, min_perm, perm_report)

        return satisfies, perm_report

    def generate_report(self, args):
        if args.diagnostic or args.performance or (args.installation and args.all):
            full_installation_report = True
        else:
            full_installation_report = False

        report = {
            "installation_report": {}
        }
        
        is_usable, mdatp_version, error = self.get_mdatp_version()
        report['installation_report']['agent_version'] = error if error else mdatp_version

        if is_usable:
            report['installation_report']['onboarding_status'] = {
                'is_onboarded': mdatp.is_onboarded(),
                'org_id': mdatp.get_org_id(),
                'release_ring': mdatp.get_release_ring()
            }

        support_info = self.detect_within_support_window()
        if support_info:
            report['installation_report']['support_status'] = support_info

        if full_installation_report or args.distro:
            distro_status = self.get_supported_distro_status()
            is_supported = distro_status['is_supported']
            if is_supported is not None:
                if is_supported is True:
                    log.info(f"  MDE is supported on distro: {distro_status['name']} {distro_status['version_id']}")

                report['installation_report']['distro'] = distro_status
                fanotify_flags = self.get_fanotify_kernel_flags()
                if fanotify_flags:
                    report['installation_report']['distro']['fanotify_flags'] = fanotify_flags
            else:
                log.error(f'  Unable to capture report for distro support')

        if full_installation_report or args.connectivity:
            status = self.get_connectivity_status(args)
            if status:
                report['installation_report']['connectivitytest'] = status

        if full_installation_report or args.min_requirement:
            status = self.check_min_requirement(args)
            if status:
                report['installation_report']['min_requirement'] = status

        if full_installation_report or args.external_dep:
            dependency = self.get_dependency_status()
            if dependency:
                report['external_depedency'] = dependency

        health_report = self.capture_mde_health()
        if health_report:
            report['mde_health'] = health_report

        satisfies, folder_perm = self.capture_folder_perm()
        if folder_perm:
            report['folder_perm'] = {'satisfies': satisfies}
            report['folder_perm'].update(folder_perm)

        log.info(f'  Installation report collected.')
        return report

def capture_installation_report(args):
    if args.installation and not args.all:
        args.all = not (args.distro or args.connectivity or args.external_dep or args.min_requirement) #default behaviour. If no option is given , all to use
    if args.installation and not (args.all or args.distro or args.connectivity or args.external_dep or args.min_requirement):
        log.error(f'  Installation mode not captured with correct option. Please check --help')
        return None

    log.info(f'  Collecting installation report')
    report_data = InstallationReport().generate_report(args)

    if report_data:
        installation_report_path = TempDirectoryManager.create_temp_file(prefix='installation_report', suffix=".json")
        log.info(f'  Adding installation_report.json to report directory')
        with open(installation_report_path, 'w', encoding='utf-8') as writer:
            json.dump(report_data, writer, indent=4)
        return installation_report_path
    else:
        log.error(f'  Installation report collection failed')
        return None
