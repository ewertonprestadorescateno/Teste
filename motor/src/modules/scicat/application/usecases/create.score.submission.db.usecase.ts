import { Injectable } from '@nestjs/common'
import { CreateScoreRepository } from '../../infra/repository/create.score.db.repository'

@Injectable()
export class ScoreUseCase{  

    constructor(private readonly createScoreRepository:CreateScoreRepository, ) {}

    async findScoreFavelas(cep:string){          
        let result = await this.createScoreRepository.findFavelas(cep)
        let score:string ="10";
        if(result.length == 0){
            score = "0"
        }
        return score;       
    }
    async findScoreCorreios(cep:string){          
     let result= await this.createScoreRepository.findCorreios(cep)
    let score = result.toString().length
    return score.toString()
    }

    async findScoreMunicipiosBiFronteira(cep:string){          
        let result= await this.createScoreRepository.findMunicipiosBiFronteira(cep)
        let score:string ="10";
        if(result.length == 0){
            score = "0"
        }
        return score;   
       }

    async findScoreMunicipiosFronteira(cep:string){          
        let result= await this.createScoreRepository.findMunicipiosFronteira(cep)
        let score:string ="10";
        if(result.length == 0){
            score = "0"
        }
        return score;   
    }    

    async findScoreRodoviarias(cep:string){          
        let result= await this.createScoreRepository.findRodoviarias(cep)
        let score:string ="10";
        if(result.length == 0){
            score = "0"
        }
        return score;   
    }

    async findScoreAeroportos(cep:string){          
        let result= await this.createScoreRepository.findAeroportos(cep)
        let score:string ="10";
        if(result.length == 0){
            score = "0"
        }
        return score;   
    }

    async findScorePortos(cep:string){          
        let result= await this.createScoreRepository.findPortos(cep)
        let score:string ="10";
        if(result.length == 0){
            score = "0"
        }
        return score;   
    }

}

