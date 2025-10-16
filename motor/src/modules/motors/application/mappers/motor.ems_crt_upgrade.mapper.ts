import { Prisma, EMS_CRT_UPGRADE } from "@prisma/client";
import {
  EmsCrtUpgradeDomain,
  EmsCrtUpgradeProps
} from "../../domain/entity/motor.ems_crt_upgrade.domain";

export class EmsCrtUpgradeMotorMapper {

    static toDomain(
      dbEvent: EMS_CRT_UPGRADE,
    ): EmsCrtUpgradeDomain {
      const emsCrtUpgradeProps: EmsCrtUpgradeProps = {
      cartao: dbEvent.cartao,
      mci: dbEvent.mci,

    }
  return EmsCrtUpgradeDomain.create(emsCrtUpgradeProps)
}
 
static toPersistence(
    ems: EmsCrtUpgradeDomain,
  ): Prisma.EMS_CRT_UPGRADEUncheckedCreateInput {
 
  return{
  cartao: ems.cartao,
  mci: ems.mci,
  nrcontacartao: ems.nrcontacartao,
  dtemissaoplastico: ems.dtemissaoplastico,   
  idade: ems.idade, 
	limiteconta: ems.limiteconta,
	cep: ems.cep,
	cepanterior: ems.cepanterior,
	cidadeatual: ems.cidadeatual,
	cidadeanterior: ems.cidadeanterior,
	bairro: ems.bairro,
	logradouro: ems.logradouro,
  uf:ems.uf,
  municipiosbi:ems.municipiosbi,
  municipios:ems.municipios,
  regioesaeroportos:ems.regioesaeroportos,
  regioesportos:ems.regioesportos,
  regioesrodoviarias:ems.regioesrodoviarias,
  regioesfavelas:ems.regioesfavelas,
  regioescorreios:ems.regioescorreios,
  atividade:ems.atividade,
  total:ems.total,

    } as unknown as Prisma.EMS_CRT_UPGRADEUncheckedCreateInput;

}

}