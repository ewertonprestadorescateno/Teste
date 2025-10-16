import { Injectable } from '@nestjs/common'
import * as fs from 'fs';
import * as path from 'path';
import { ScoreTablesRepository } from '../../infra/repository/motors.score.tables.repository';



@Injectable()
export class ScoreTablesUseCase {

  constructor(private readonly scoreTablesRepository: ScoreTablesRepository ) {}
    
   async scoreTablesMail(postCode:string)  
   {     
    return  await this.scoreTablesRepository.findCorreios(postCode)
   }
   async scoreTablesShantyTowns(postCode:string)  
   {     
    return  await this.scoreTablesRepository.findFavelas(postCode)
   }
   async scoreTablesDoubleFrontier(postCode:string)  
   {     
    return await this.scoreTablesRepository.findMunicipiosBiFronteira(postCode)
   }
   async scoreTablesFrontier(postCode:string)  
   {     
    return await this.scoreTablesRepository.findMunicipiosFronteira(postCode)
   }  
   async scoreTablesBusStation(postCode:string)  
   {     
    return await this.scoreTablesRepository.findRodoviarias(postCode)
   }  
   async scoreTablesAirport(postCode:string)  
   {     
    return await this.scoreTablesRepository.findAeropostos(postCode)
   }  
   async scoreTablesPorts(postCode:string)  
   {     
    return await this.scoreTablesRepository.findPortos(postCode)
   }   
} 


