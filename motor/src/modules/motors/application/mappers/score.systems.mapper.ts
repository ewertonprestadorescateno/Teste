import { Prisma, score_sistema } from "@prisma/client";
import {
  ScoreSystemsDomain,
  ScoreSystemsProps
} from "../../domain/entity/score.systems.domain";

export class ScoreSystemsMapper {

    static toDomain(
      dbEvent: score_sistema,
    ): ScoreSystemsDomain {
      const emsCrtUpgradeProps: ScoreSystemsProps = {
        
        cartao: dbEvent.cartao,
        mci: dbEvent.mci,
        nrcontacartao: dbEvent.nrcontacartao,
        dataemissao: dbEvent.dataemissao,  
        tipoarquivo: dbEvent.tipoarquivo,        
        regioesfavelas: dbEvent.regioesfavelas,
        regioescorreios: dbEvent.regioescorreios,  
        total: dbEvent.total,      
        createdAt: dbEvent.createdAt,
        status:dbEvent.status,
        parametrizado:dbEvent.parametrizado,
        cep:dbEvent.cep,
        cepanterior:dbEvent.cepanterior  ,
        idade: Number(dbEvent.idade),
        limiteconta: dbEvent.limiteconta,
        dtprocessamento:dbEvent.dtprocessamento,
        cidadeatual:dbEvent.cidadeatual,
        cidadeanterior:dbEvent.cidadeanterior,
        bairro:dbEvent.bairro,
        logradouro:dbEvent.logradouro,
        uf:dbEvent.uf,
        uf_anterior:dbEvent.uf_anterior,
        createdBy:dbEvent.createdBy,
        motivopedido:dbEvent.motivopedido,
        entrega:dbEvent.entrega,
        data_ativacao:dbEvent.data_ativacao,
        descricao_modalidade:dbEvent.descricao_modalidade,
        canal_solicitacao:dbEvent.canal_solicitacao,
        canal_entrada:dbEvent.canal_entrada,
        alteracao_endereco_emissao_plastico:dbEvent.alteracao_endereco_emissao_plastico,
    }
  return ScoreSystemsDomain.create(emsCrtUpgradeProps)
}
 
static toPersistence(
    ems: ScoreSystemsDomain,
  ): Prisma.score_sistemaUncheckedCreateInput {
 
        return{
        cartao: ems.cartao,
        mci: ems.mci,
        nrcontacartao: ems.nrcontacartao,
        dataemissao: ems.dataemissao,  
        tipoarquivo: ems.tipoarquivo,
        regioesfavelas: ems.regioesfavelas,
        regioescorreios: ems.regioescorreios,  
        total: ems.total,
        createdBy: ems.createdBy,
        createdAt: ems.createdAt,
        status: ems.status,
        parametrizado: ems.parametrizado,
        cep:ems.cep,
        idade:Number(ems.idade),
        limiteconta:ems.limiteconta,
        dtprocessamento:ems.dtProcessamento, 
        cidadeatual:ems.cidadeatual,
        cidadeanterior:ems.cidadeanterior,
        bairro:ems.bairro,
        logradouro:ems.logradouro,
        uf:ems.uf,
        uf_anterior:ems.uf_anterior,        
        motivopedido:ems.motivopedido,
        entrega:ems.entrega,
        data_ativacao:ems.data_ativacao,
        descricao_modalidade:ems.descricao_modalidade,
        canal_solicitacao:ems.canal_solicitacao,
        canal_entrada:ems.canal_entrada,
        cepanterior:ems.cepanterior,
        alteracao_endereco_emissao_plastico:ems.alteracao_endereco_emissao_plastico,

    } as unknown as Prisma.score_sistemaUncheckedCreateInput;
}
}