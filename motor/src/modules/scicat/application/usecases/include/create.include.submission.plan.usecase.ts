import { Injectable } from '@nestjs/common'
import * as fs from 'fs';
import * as path from 'path';
import { IncludeMLRepository } from '../../../infra/repository/include/create.include.submission.db.repository'
import { ScoreUseCase } from '../../../application/usecases/create.score.submission.db.usecase'
import { ReadFileService } from '../../../infra/service/create.readfile.csv.service'
import { Workbook } from "exceljs";

@Injectable()
export class CreateCSVIncludeUseCase{  

    constructor(private readonly readFileService: ReadFileService,
                private readonly includePlanRepository:IncludeMLRepository,
                private readonly scoreUseCase:ScoreUseCase, ) {}

    async executeArchive(){
    const array =  (await this.readFileAdicional()).toString().split("\n"); 
    const promises = [];
  
    for(let i = 1; i < (array.length-1); i++) { 
 
    promises.push(await this.readFileService.makeFileCVS(array[i]))
    }
     return await promises;     
}

    async readFileAdicional(){
    const filePath = path.join('/Cateno/teste.csv');
    const configFIle = fs.readFileSync(filePath, {encoding: 'latin1'});

    return configFIle.toString()
   }

  async getIncludeDatabase(processDate:string){

    const fields= await this.includePlanRepository.get("2025-01-07")

    for (const score in fields) {  

      fields[score].regioesfavelas = await this.scoreUseCase.findScoreFavelas(fields[score].cep)
      fields[score].regioescorreios = await this.scoreUseCase.findScoreCorreios(fields[score].cep)
      fields[score].municipiosbi = await this.scoreUseCase.findScoreMunicipiosBiFronteira(fields[score].cep)
      fields[score].municipios = await this.scoreUseCase.findScoreMunicipiosFronteira(fields[score].cep)
      fields[score].regioesaeroportos = await this.scoreUseCase.findScoreAeroportos(fields[score].cep)
      fields[score].regioesportos = await this.scoreUseCase.findScorePortos(fields[score].cep)
      fields[score].regioesrodoviarias = await this.scoreUseCase.findScoreRodoviarias(fields[score].cep)
      
    }
  
    const workbook = new Workbook();
    const worksheetInclude = workbook.addWorksheet("Submission_Include");

    worksheetInclude.columns =[
       
        { header: "Numero do Cartão", key: "nrcartao" },
        { header: "MCI", key: "mci"},
        { header: "Número da conta cartao", key: "nrcccartao"},
        { header: "Data da emissao do plastico", key: "dataEmissaoPlastico"},
        { header: "Total Score", key: "totalInclude"},
     ]
      let dataInclude;    
     

      for (const index in fields) {    
        dataInclude = [
          {
            totalInclude: fields[index].total,
            nrcartao: fields[index].cartao,
            mci: fields[index].mci,
            nrcccartao: fields[index].nrcontacartao,          
            dataEmissaoPlastico: fields[index].dtemissaoplastico,
           
          },
        ];
        dataInclude.forEach((valems, _) => {
          worksheetInclude.addRow(valems);
        });
      }
      const buffer = await workbook.csv.writeFile("/Cateno/Profile.csv"); 

  }
}
