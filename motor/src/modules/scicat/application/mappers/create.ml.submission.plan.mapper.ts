import { Prisma, EMS_CRT_APP, INCLUSAO_CONTA_CARTAO } from "@prisma/client";
import {
  IncludePlanDomain,
  IncludePlanProps
} from "../../domain/entity/create.ml.submission.plan.domain";

export class IncludePlanMapper {
 
    static toDomain(
      dbEvent: INCLUSAO_CONTA_CARTAO,
    ): IncludePlanDomain {
      const emsCrtUpgradeProps: IncludePlanProps = {
      cartao: dbEvent.cartao,
      mci: dbEvent.mci,

    }
  return IncludePlanDomain.create(emsCrtUpgradeProps)
}
 
static toPersistence(
    ems: IncludePlanDomain,
  ): Prisma.INCLUSAO_CONTA_CARTAOUncheckedCreateInput {
 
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
} as unknown as Prisma.INCLUSAO_CONTA_CARTAOUncheckedCreateInput;
}
}