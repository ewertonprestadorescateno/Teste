import { Injectable } from '@nestjs/common'
import { EmsCrtUpgradeRepository } from '../../infra/repository/motors.ems_crt_upgrade.repository';
import { EmsCrtUpgradeDomain } from '../../domain/entity/motor.ems_crt_upgrade.domain';
import { ProcessMotorUpgradeUseCase } from '../../application/usecase/motors.process.upgrade.usecase';



@Injectable()
export class EmsCrtUpgradeUsecase {
  
    constructor( private readonly processMotorUpgradeUseCase: ProcessMotorUpgradeUseCase,
      private readonly emsCrtUpgradeRepository: EmsCrtUpgradeRepository
     ) {}  
   
   async execute(){
   const formatLine =  await this.processMotorUpgradeUseCase.execute()
   for (let i=0; i < 502; i++){
   this.save(formatLine[i])   
  }  
}
    save(formatLine){
    let string;
    let objectValue;   

     string = JSON.stringify(formatLine);
     objectValue = JSON.parse(string);          
               
    const ems = EmsCrtUpgradeDomain.create({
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
    this.emsCrtUpgradeRepository.save(ems)  
}
}


