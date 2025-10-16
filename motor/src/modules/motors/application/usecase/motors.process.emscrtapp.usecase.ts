import { Injectable } from '@nestjs/common'
import { EmsCrtAppRepository } from '../../infra/repository/motors.ems_crt_app.repository';
import { EmsCrtAppDomain } from '../../domain/entity/motor.ems_crt_app.domain';
import { ProcessMotorAppUseCase } from './motors.process.app.usecase';



@Injectable()
export class EmsCrtAppUsecase {
  
    constructor( private readonly processMotorAppUseCase: ProcessMotorAppUseCase,
      private readonly emsCrtAppRepository: EmsCrtAppRepository
     ) {}  
   
   async execute(){
   const formatLine =  await this.processMotorAppUseCase.execute()
   for (let i=0; i < formatLine.length; i++){
   this.save(formatLine[i])   
  }  
}
save(formatLine){
    let string;
    let objectValue;   

     string = JSON.stringify(formatLine);
     objectValue = JSON.parse(string);          
               
    const ems = EmsCrtAppDomain.create({
      cartao : objectValue['cartao'],
      mci: objectValue['MCI'],
      nrcontacartao: objectValue['numeroContaCartao'],
      dtemissaoplastico: objectValue['dataEmissaoPlastico'],
      idade: objectValue['idade'],
      limiteconta: objectValue['limiteConta'],
      cep: objectValue['cep'], 
      cepanterior: objectValue['cepAnterior'], 
      cidadeatual: objectValue['cidadeAtual'],
      cidadeanterior: objectValue['cidadeAnterior'],
      bairro: objectValue['bairro'],
      logradouro: objectValue['logradouro'],	
      uf:objectValue['uf'],
      municipiosbi: objectValue['scoreBiFronteira'].toString(),
      municipios: objectValue['scoreFronteira'].toString() , 
      regioesaeroportos: objectValue['scoreAeroportos'].toString() ,
      regioesportos: objectValue['scorePortos'].toString(), 
      regioesrodoviarias: objectValue['scoreRodoviarias'].toString(),
      regioesfavelas: objectValue['scoreFavelas'].toString() , 	
      regioescorreios: objectValue['scoreCorreio'].toString(),
      atividade: objectValue['scoreAtividade'].toString(),
      total: objectValue['total'].toString(),
    })  

    this.emsCrtAppRepository.save(ems)  
}
}


