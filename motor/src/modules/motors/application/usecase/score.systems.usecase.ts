import { Injectable } from '@nestjs/common'
import { ScoreSystemsRepository } from '../../infra/repository/score.systems.repository';
import { ScoreSystemsDomain } from '../../domain/entity/score.systems.domain';
import { ProcessMotorUpgradeUseCase } from './motors.process.upgrade.usecase';
import { ProcessMotorAppUseCase } from './motors.process.app.usecase';
import { ProcessMotorAdditionalUseCase } from './motors.process.additional.usecase';
import { ProcessMotorInclusdeUseCase } from './motors.process.include.usecase';
import { EmsCrtUpgradeRepository } from '../../infra/repository/motors.ems_crt_upgrade.repository';
import { ScoreDBUseCase } from './score.db.usecase';


@Injectable()
export class ScoreSystemsUseCase {
    constructor(       
      private readonly processMotorUpgradeUseCase: ProcessMotorUpgradeUseCase,
      private readonly processMotorAppUseCase: ProcessMotorAppUseCase,
      private readonly scoreSystemsRepository: ScoreSystemsRepository,
      private readonly processMotorAdditionalUseCase: ProcessMotorAdditionalUseCase,
      private readonly processMotorInclusdeUseCase: ProcessMotorInclusdeUseCase,
      private readonly emsCrtUpgradeRepository: EmsCrtUpgradeRepository,
      private readonly scoreDBUseCase: ScoreDBUseCase,
      )      
      {}


      async chargeScore(type:string){        
        const archives = {
          include: 1,
          upgrade: 2,
          app: 3,
          add: 4
        }      
        for(const index in archives){
                      
           await this.chargeDB(archives[index])
                  
        }     
      }
      
      async chargeDB(type:number){
    
        
        if( type==1 ){
          const result = await this.emsCrtUpgradeRepository.getInclude()
          console.log("Quantidade de registro carga Inclusão Conta  " + result.length)  
          this.saveFromDatabase(result,"include")
         }

         if( type==2 ){
          const result = await this.emsCrtUpgradeRepository.getUpgrade()
          console.log("Quantidade de registro carga Upgrade  " + result.length)  
          this.saveFromDatabase(result,"upgrade")
         }
         if( type==3 ){
          const result = await this.emsCrtUpgradeRepository.getApp()
          console.log("Quantidade de registro carga app  " + result.length)  
          this.saveFromDatabase(result,"app")
         }
	
         if( type==4 ){
          const result = await this.emsCrtUpgradeRepository.getAdd()
          console.log("Quantidade de registro carga Add " + result.length)  
          this.saveFromDatabase(result,"add")
         }
      } 

    async getUpgrade(type:string, dtini:string ){
      
    if(type=="upgrade"){
     const formatLine =  await this.processMotorUpgradeUseCase.execute()
    
     for (let i=0; i < formatLine.length; i++){
     this.save(formatLine[i],"upgrade")    
    }
     }else{

    const result = await this.emsCrtUpgradeRepository.getUpgrade() 
    this.saveFromDatabase(result,"upgrade")    
     }

  }
    async app(type:string, dtini:string){

      if(type=="app"){
      const formatLine =  await this.processMotorAppUseCase.execute()
      for (let i=0; i < formatLine.length; i++){
      this.save(formatLine[i],"app")   
       }  
     }else{
      const result = await this.emsCrtUpgradeRepository.getApp()     
      this.saveFromDatabase(result,"app")
     }
    
    }

     async add(type:string, dtini:string){

      if(type=="add"){
      const formatLine =  await this.processMotorAdditionalUseCase.execute()
      for (let i=0; i < formatLine.length; i++){
      this.save(formatLine[i],"add")   
       }  }else{
        const result = await this.emsCrtUpgradeRepository.getAdd()
        this.saveFromDatabase(result,"add")
        
       }
     }

     async include(type:string){
    
      if(type=="include"){
      const formatLine =  await this.processMotorInclusdeUseCase.execute()
      for (let i=0; i < formatLine.length; i++){
      this.save(formatLine[i],"include")   
       }}else{
       const result = await this.emsCrtUpgradeRepository.getInclude()
        console.log("Quantidade de registro carga " + result.length)  
        this.saveFromDatabase(result,"include")
       }  
     } 
    
     save(formatLine, type:string){
      let string;
      let objectValue;   

       string = JSON.stringify(formatLine);
       objectValue = JSON.parse(string);           
                 
      const ems = ScoreSystemsDomain.create({
        cartao : objectValue['cartao'],
        mci: objectValue['MCI'],
        nrcontacartao: objectValue['numeroContaCartao'],
        dataemissao: objectValue['dataEmissaoPlastico'],
        tipoarquivo: type,
        status : "Em analise",       
        regioesfavelas: objectValue['scoreFavelas'].toString(), 	
        regioescorreios: objectValue['scoreCorreio'].toString(),
        limiteconta: objectValue['scoreLimiteConta'].toString(),
        idade: objectValue['scoreIdade'].toString(),  
        total: parseInt(objectValue['total'].toString()),
        parametrizado: "S",
        cep: objectValue['cep'],
      })  

      this.scoreSystemsRepository.save(ems)
}

async getUf()  
{     
 return  await this.scoreSystemsRepository.findUf()
}

async getCities()  
{     
 return  await this.scoreSystemsRepository.findCities()
}

async getCitiesByStates (uf:string)  
{     
 return  await this.scoreSystemsRepository.findCitiesByStates(uf)
}

async getDistricts(city:string)  
{     
 return  await this.scoreSystemsRepository.findDistrictByCities(city)
}
async getScoreTotal()  
{     
 return  await this.scoreSystemsRepository.findScoreTotal()
}

async getHighScore()  
{     
 return  await this.scoreSystemsRepository.findHighScore()
}

async getSearchCard(id:string,type:string)  
{     
 return  await this.scoreSystemsRepository.findFilesBySearch(id,type)
}


async getPagination(relation:string,type:string, page:number)  
{   

  let cartao;
  let numeroCartao;
  if(relation.length != 0){
    cartao = JSON.parse(relation)
    numeroCartao = cartao.where.cartao
  }
  
  
  const isEmpty = Object.keys(relation).length === 0;

  if(isEmpty){
  return await this.scoreSystemsRepository.findpaginationByDate(page)
  }  
  if(!isEmpty && numeroCartao.length !=0){
    return this.scoreSystemsRepository.findCard(numeroCartao)
  }
  if(!isEmpty){
    return this.scoreSystemsRepository.findpagination(relation,type,page)
  } 
}

async getPaginationByNumber(name,type, page:number)  
{   
 return  await this.scoreSystemsRepository.findbyNumbers(name,type)
}

async getHighScoreUser()  
{     
 return  await this.scoreSystemsRepository.findHighScoreUser()
}

async getHighScoreAuto()  
{     
 return  await this.scoreSystemsRepository.findHighScoreAuto()
}

async getCreateScore()  
{     
 return  await this.scoreSystemsRepository.findGetCreateScore()
}
  
async getUpdateScore(id:number)  
{     
 return  await this.scoreSystemsRepository.findGetUpdateScore(id)
}

async getLocalization()  
{     
 return  await this.scoreSystemsRepository.findGetLocalization()
}

async UpdateScore(idOrder:number, jsonScore:string)  
{     
  let jsonString = jsonScore["fields"]
  let json = JSON.stringify(jsonString)
  const objectValue =   JSON.parse(json);

  const ems = ScoreSystemsDomain.create({    
    cartao : objectValue.cartao,
    mci: objectValue.mci,
    nrcontacartao: objectValue.conta,
    dataemissao: objectValue.dataemissao,
//    dtprocessamento:
//    tipoarquivo: objectValue.tipo,
    status : objectValue.status,    
    regioesfavelas: objectValue.favelas , 	
    regioescorreios: objectValue.correios,    
    idade: objectValue.idade,
    limiteconta: objectValue.limiteconta,
    total: parseInt(objectValue.total),
    parametrizado:"U"
  })  
    
  
//  this.scoreSystemsRepository.save(ems)
   return  await this.scoreSystemsRepository.update(Number(objectValue.id),ems)
}

async getUser(name:any, pws:string)  
{     
   const userPass =  await this.scoreSystemsRepository.findUser(name)
   let json = JSON.stringify(userPass)
   let itemList = <any[]>JSON.parse(json);

   if(userPass.length == 0){
    return JSON.stringify("error")
    }

    if(itemList[0].pass == pws){
     return "success"
  }else{
    return "error"
  }
  }
////Nova Alimemtação
saveFromDatabase(formatLine, type:string){
const jsonObj: { [key: string]: any } = formatLine;
this.scoreDBUseCase.makeScore(jsonObj,type)
}

async getCard (card:string)  
{     
 return  await this.scoreSystemsRepository.findCard(card)
}

}

