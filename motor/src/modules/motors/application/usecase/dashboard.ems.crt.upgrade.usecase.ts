import { Injectable } from '@nestjs/common'

import * as fs from 'fs';
import * as path from 'path';
import { EmsCrtUpgradeRepository } from '../../infra/repository/motors.ems_crt_upgrade.repository';
import { EmsCrtUpgradeDomain } from '../../domain/entity/motor.ems_crt_upgrade.domain';
import { InvoiceRepository } from '../../infra/repository/invoice_repository';

@Injectable()
export class DashboardUpgradeUseCase {

    constructor(private readonly emsCrtUpgradeRepository: EmsCrtUpgradeRepository,
                private readonly invoiceRepository: InvoiceRepository
     ) {}
     
    async execute()
    {
    const array =  (await this.readFile()).toString().split("\n"); 

    for(let i = 1; i <= array.length -1; i++) {      
      this.makeFile(array[i])
    }
    }

   async readFile(){
    const filePath = path.join('/tmp/EMS_CRT_UPGRADE.txt');
   // const filePath = path.join('/Cateno/InputClients/EMS_CRT_UPGRADE.txt');
    const configFIle = fs.readFileSync(filePath, {encoding: 'latin1'});

    return configFIle.toString()
   }

   async makeFile(linha: string){
   const formatLine = linha.split(";") 
  
//neste ponto

const ems = EmsCrtUpgradeDomain.create({
  cartao : formatLine[0],
  mci: formatLine[1],
  nrcontacartao: formatLine[2],
  dtemissaoplastico: formatLine[3],
  idade: formatLine[4],
	limiteconta: formatLine[5],
	cep: formatLine[6],
	cepanterior: formatLine[7],
	cidadeatual: formatLine[8],
	cidadeanterior: formatLine[9],
	bairro: formatLine[10],
	logradouro: formatLine[11]
  
})

this.emsCrtUpgradeRepository.save(ems)
}

async updateUpgrade(upgrade: string, id: string){

const jsonArray = JSON.stringify(upgrade);
const json = JSON.parse(jsonArray);


  const ems = EmsCrtUpgradeDomain.create({
    id:json.id,
    cartao: json.cartao,
    limiteconta: json.limiteconta,
    nrcontacartao: json.nrcontacartao,
    total: json.total, 
  })
  this.invoiceRepository.update(id,ems)

}


} 


