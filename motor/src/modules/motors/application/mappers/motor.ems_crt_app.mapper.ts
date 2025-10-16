import { Prisma, EMS_CRT_APP } from "@prisma/client";
import {
  EmsCrtAppDomain,
  EmsCrtAppProps
} from "../../domain/entity/motor.ems_crt_app.domain";

export class EmsCrtAppMotorMapper {
 
    static toDomain(
      dbEvent: EMS_CRT_APP,
    ): EmsCrtAppDomain {
      const emsCrtUpgradeProps: EmsCrtAppProps = {
      cartao: dbEvent.cartao,
      mci: dbEvent.mci,

    }
  return EmsCrtAppDomain.create(emsCrtUpgradeProps)
}
 
static toPersistence(
    ems: EmsCrtAppDomain,
  ): Prisma.EMS_CRT_APPUncheckedCreateInput {
 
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

    } as unknown as Prisma.EMS_CRT_APPUncheckedCreateInput;

}

}