import { Injectable } from '@nestjs/common'

import { InvoiceRepository } from '../../infra/repository/invoice_repository';


@Injectable()
export class InvoiceUseCase {
    constructor(private readonly invoiceRepository: InvoiceRepository ) {}   

   async invoiceDashboardUpgrade():Promise<any> 
   {     
    const teste =  await this.invoiceRepository.findDashUpgrade()

    return teste;
   }

   async invoiceDashboardApp():Promise<any> 
   {     
    const teste =  await this.invoiceRepository.findDashApp()

    return teste;
   }

   async invoiceDashboardInclude():Promise<any> 
   {     
    const teste =  await this.invoiceRepository.findDashAddInclude()

    return teste;
   }

   async invoiceDashboardBankAccount():Promise<any> 
   {     
    const teste =  await this.invoiceRepository.findDashBankAccount()

    return teste;
   }



   async invoice()  
   {     
    return  await this.invoiceRepository.findDashApp()
   }

    

}
