# -*- coding: utf-8 -*-
# sudo python2 find_python_package.py --ScriptName find_python_package.py --package <package_name> -d /home/user/envs,/opt/venvs -g /usr/local/lib,/tmp/venv/lib
# sudo python3 find_python_package.py --ScriptName find_python_package.py --package <package_name> -d /home/user/envs,/opt/venvs -g /usr/local/lib,/tmp/venv/lib
from __future__ import print_function, division
import os
import argparse
import json
import time
import traceback
import functools
import sys
import re
import io

RELEASE_MODE = True
SKIP_RESULTS = False

def outputdebug(message):
    if not RELEASE_MODE:
        print(message)

def parse_version(version_str):
    parts = version_str.split(".")
    major = int(parts[0])
    minor = int(parts[1]) if len(parts) > 1 else 0
    return major, minor

# reading the file to get the version for reliability instead of getting from the path
def read_from_metadata(path):
    outputdebug("Reading metadata from: {}".format(path))

    results = {}

    with io.open(path, "r", encoding="utf-8") as f:
        for line in f:
            if line.startswith("Version:"):
                results["version"] = line.split(":", 1)[1].strip()
            if line.startswith("Name:"):
                results["packageName"] = line.split(":", 1)[1].strip()

    return results


def find_pyvenv_cfg_paths(search_dirs):
    pyvenv_paths = []
    for base_dir in search_dirs:
        for root, dirs, files in os.walk(base_dir):
            if "pyvenv.cfg" in files:
                pyvenv_paths.append(os.path.join(root, "pyvenv.cfg"))
    return pyvenv_paths

def find_package_metadata(env_root, packages, is_venv=False):
    matches = []

    def scan_site_packages(site_pkgs):
        if not os.path.isdir(site_pkgs):
            return
        outputdebug("Scanning: {}".format(site_pkgs))
        for d in os.listdir(site_pkgs):
            metadata_path = os.path.join(site_pkgs, d, "METADATA")
            for package in packages:
                if (
                    d.lower().startswith(package.lower() + "-")
                    and d.endswith(".dist-info")
                    and os.path.isfile(metadata_path)
                ):
                    matches.append(metadata_path)

    if is_venv:
        for lib_dir in ["lib", "lib64", "Lib"]:
            lib_path = os.path.join(env_root, lib_dir)
            if not os.path.isdir(lib_path):
                continue
            for pyver in os.listdir(lib_path):
                site_pkgs = os.path.join(lib_path, pyver, "site-packages")
                scan_site_packages(site_pkgs)
    else:
        scan_site_packages(env_root)

    return matches

def get_installed_python_versions(min_version):
    base_dirs = ["/usr/lib", "/usr/local/lib", "/usr/lib64", "/usr/local/lib64", "/tmp/venv/lib"]
    found_versions = set()
    version_pattern = re.compile(r'python(\d+)\.(\d+)')

    min_py_tuple = parse_version(min_version)
    outputdebug("min python version: {}".format(min_version))

    for base in base_dirs:
        try:
            for entry in os.listdir(base):
                match = version_pattern.match(entry)
                if match:
                    ver_major = int(match.group(1))
                    ver_minor = int(match.group(2))
                    if (ver_major, ver_minor) >= min_py_tuple:
                        found_versions.add("python{}.{}".format(ver_major, ver_minor))
        except OSError:
            continue

    return sorted(found_versions)

def run_scan(search_dirs, global_dirs, packages, min_python_version):
    outputdebug("\nRunning scan")
    results = []

    # Scan for pyvenv.cfg to locate virtual environments
    # Avoids false positives from unrelated site-packages paths
    # Improves accuracy and keeps logic maintainable
    pyvenv_cfgs = find_pyvenv_cfg_paths(search_dirs)
    for cfg_path in pyvenv_cfgs:
        venv_root = os.path.dirname(cfg_path)
        outputdebug("Found virtualenv: {}".format(venv_root))
        metadata_file_paths = find_package_metadata(venv_root, packages, True)
        for path in metadata_file_paths:
            outputdebug("Found package: {}".format(path))
            metadata = read_from_metadata(path)
            results.append({
                "package": metadata["packageName"],
                "version": metadata["version"],
                "path": path
            })

    installed_pyvers = get_installed_python_versions(min_python_version)

    default_global_site_paths = [
        "/usr/lib/{}/site-packages",
        "/usr/lib64/{}/site-packages",
        "/usr/local/lib/{}/site-packages",
        "/tmp/venv/lib/{}/site-packages",
        "/usr/lib/{}/dist-packages",
        "/usr/lib64/{}/dist-packages",
        "/usr/local/lib/{}/dist-packages",
        "/usr/local/lib64/{}/dist-packages",
        "/tmp/venv/lib/{}/dist-packages"
    ]

    global_path_args = global_dirs if global_dirs else default_global_site_paths
    global_site_paths = [gpath.format(pyver) for pyver in installed_pyvers for gpath in global_path_args]

    for root in global_site_paths:
        outputdebug("Checking global site-packages: {}".format(root))
        metadata_file_paths = find_package_metadata(root, packages)
        for path in metadata_file_paths:
            outputdebug("Found package: {}".format(path))
            metadata = read_from_metadata(path)
            results.append({
                "package": metadata["packageName"],
                "version": metadata["version"],
                "path": path
            })

    return results

def parse_args():
    parser = argparse.ArgumentParser(description="Scan for Python package")
    parser.add_argument("--ScriptName", dest='script_name', help='name of the script')
    parser.add_argument("-d", "--dirs", default="", help="Comma-separated directories to search for virtual environments")
    parser.add_argument("-g", "--globalDirs", default="", help="Comma-separated directories to search globally")
    parser.add_argument("-p", "--package", required=True, help="Comma-separated package names to search")
    parser.add_argument("--mode", default="RELEASE", help="Run mode: DEBUG or RELEASE")
    parser.add_argument("--skip_results", default="no", help="For skipping results output for monitoring purpose")
    parser.add_argument("--min_python_version", default="3.10", help="Minimum python version")
    return parser.parse_args()

def main(args):
    if os.geteuid() != 0:
        raise ValueError("script needs to be run as root")

    if args.mode.upper() == "DEBUG":
        global RELEASE_MODE
        RELEASE_MODE = False

    if args.skip_results.lower() == "yes":
        global SKIP_RESULTS
        SKIP_RESULTS = True

    dirs_list = [d.strip() for d in args.dirs.split(",") if d.strip()]
    packages = [p.strip() for p in args.package.split(",") if p.strip()]
    global_dirs_list = [g.strip() for g in args.globalDirs.split(",") if g.strip()]

    results = run_scan(
        dirs_list,
        global_dirs_list,
        packages,
        args.min_python_version
    )

    outputdebug("\nFinal Result:")
    payload = dict(
        scriptVersion=1,
        cmdline=" ".join(sys.argv[1:]),
        count=len(results),
        data=results
    )

    if not SKIP_RESULTS:
        print(json.dumps(payload, indent=2))

if __name__ == "__main__":
    try:
        args = parse_args()
        sys.exit(main(args))
    except SystemExit as e:
        sys.exit(getattr(e, "code", 1))
    except Exception:
        sys.stderr.write(traceback.format_exc())
        sys.exit(3)