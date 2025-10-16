import { Injectable } from '@nestjs/common'
import { ScoreTablesRepository } from '../../infra/repository/motors.score.tables.repository';
import { ScoreSystemsDomain } from '../../domain/entity/score.systems.domain';
import { ScoreSystemsRepository } from '../../infra/repository/score.systems.repository';


@Injectable()
export class ScoreDBUseCase{ 
    constructor(private readonly scoreTablesRepository: ScoreTablesRepository,
                private readonly scoreSystemsRepository: ScoreSystemsRepository
     ) {}
      
   async  makeScore(jsonData: any, type:string){
   
    const jsonObj: { [key: string]: any } = JSON.parse(JSON.stringify(jsonData)); 
    
    for(let i = 0; i < jsonObj.length;i++ ){  
    let total =0 
    let numeroCorreio = 0;  
    let numerofavela = 0;

   let alteracao_endereco_emissao_plastico:number = parseInt(jsonObj[i]['alteracao_endereco_emissao_plastico']);
   let limiteconta = parseInt(jsonObj[i]['limiteconta']);
   let idade = parseInt(jsonObj[i]['idade']);
   let cidades;   
   

   if(alteracao_endereco_emissao_plastico == 1){
      total = total + 20
   }  else if(alteracao_endereco_emissao_plastico == 2){
      total = total + 15}
      else if(alteracao_endereco_emissao_plastico == 3){
      total = total + 10}     

   cidades =  await this.scoreTablesRepository.findCidadesLista(jsonObj[i]['cidadeatual'])
   if(cidades.toString().length > 1){     
      total = total + 50
      if(idade >= 50){
         total = total + 10
      } 
      }
       
  const ems = ScoreSystemsDomain.create({
    cartao : jsonObj[i]['cartao'],
    mci : jsonObj[i]['mci'],
    nrcontacartao : jsonObj[i]['nrcontacartao'],
    dataemissao : String(await this.dateCovert(jsonObj[i]['dtemissaoplastico'])),
    idade:Number(jsonObj[i]['idade']),
    cep : jsonObj[i]['cep'],   
    cepanterior : jsonObj[i]['cepanterior'],   
    parametrizado : "S",
    regioescorreios : String(numeroCorreio),
    regioesfavelas : String(numerofavela),
    limiteconta:Number(jsonObj[i]['limiteconta']),
    status: String(await this.statusML(total)),
    tipoarquivo:type,    
    dtprocessamento:jsonObj[i]['dtprocessamento'],
    cidadeatual:jsonObj[i]['cidadeatual'],    
    cidadeanterior:jsonObj[i]['cidadeanterior'],
    bairro:jsonObj[i]['bairro'],
    logradouro:jsonObj[i]['logradouro'],
    uf:jsonObj[i]['uf'],
    uf_anterior:jsonObj[i]['uf_anterior'],
    motivopedido:jsonObj[i]['motivopedido'],
    entrega:jsonObj[i]['entrega'],
    data_ativacao:jsonObj[i]['data_ativacao'],
    descricao_modalidade:jsonObj[i]['descricao_modalidade'],
    canal_solicitacao:jsonObj[i]['canal_solicitacao'],
    canal_entrada:jsonObj[i]['canal_entrada'],
    alteracao_endereco_emissao_plastico:parseInt(jsonObj[i]['alteracao_endereco_emissao_plastico']),
    total: total, 

   })
  this.scoreSystemsRepository.save(ems)
   }
   } 
      async dateCovert(dateToConvert:string){
       let dateparse =   dateToConvert.substring(0,10)
       let  dateConvert:string = dateparse.substring(8,11)+"/"
                               + dateparse.substring(5,7) +"/"
                               + dateparse.substring(0,4);
           return dateConvert;
      }
      async statusML(score:number){

         if(score > 50){
            return  "Alerta IA"
         }else{

            return  "Processado para Analise"
         }         
      }   
} 


