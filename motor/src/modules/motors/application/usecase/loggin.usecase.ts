import { LogginDomain, LogginProps } from "../../domain/entity/loggin.domain";
import { LogginRepository } from "../../infra/repository/loggin.repository";
import { Injectable } from '@nestjs/common'

@Injectable()
export class LogginUseCase {
    constructor(       
      private readonly logginRepository: LogginRepository,      
    ){}

    async UpdateLoggin(id:number)  
    {     
    
    const userLoggin  =  await this.logginRepository.findLoggin(id);

    let jsonString = id["fields"]
    let json = JSON.stringify(jsonString)
    const objectValue =   JSON.parse(json);


    const ems = LogginDomain.create({  

    user : objectValue.user,
    email: objectValue.email,
    token: objectValue.token,
    logged: objectValue.logged,
    pageCode:objectValue.pageCode,
    processName:objectValue.processName,
    accessAt : objectValue.accessAt,
    accessEnd: objectValue.accessEnd,   
   
    }) 
//  this.scoreSystemsRepository.save(ems)
   return  await this.logginRepository.update(Number(objectValue.id),ems)
}

async createLoggin(logginObject:any)  
    {  
//    const objectValue =   JSON.parse(logginObject);

    const ems = LogginDomain.create({  

    user : logginObject[0]["name"],
    email: logginObject[0]["email"],
    token: "",
    logged: true,
    pageCode: 0,
    processName:"login",
    accessAt : logginObject[0].accessAt,
    accessEnd: logginObject[0].accessEnd,  
    }) 

//    console.log(logginObject)
//  this.scoreSystemsRepository.save(ems)
   return  await this.logginRepository.save(ems)
}

async getUser(idUser:string):Promise<any> 
{     
 let user =  await this.logginRepository.findUser(idUser);
 
 return user;
}

}