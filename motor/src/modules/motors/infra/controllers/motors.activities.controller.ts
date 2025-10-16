import {
  Body,
  Controller,  
  Get,  
  Param,  
  Put,  
  Res, 
  SerializeOptions,
} from "@nestjs/common";


import { EmsCrtUpgradeUsecase } from '../../application/usecase/motors.process.emscrtupgrade.usecase';
import { EmsCrtAppUsecase } from '../../application/usecase/motors.process.emscrtapp.usecase';
import { ProcessMotorAppUseCase } from '../../application/usecase/motors.process.app.usecase';
import { ProcessMotorInclusdeUseCase } from '../../application/usecase/motors.process.include.usecase';
import { ProcessMotorUpgradeUseCase } from '../../application/usecase/motors.process.upgrade.usecase';
import { ProcessMotorAdditionalUseCase } from '../../application/usecase/motors.process.additional.usecase';
import { InvoiceUseCase } from '../../application/usecase/invoice.usecase';




import { Response } from "express";
import { Workbook } from "exceljs";


@Controller('motorsacitivities')
export class MotorsActivitiesController {
  constructor(

    private readonly processMotorAppUseCase:ProcessMotorAppUseCase,
    private readonly processMotorInclusdeUseCase:ProcessMotorInclusdeUseCase,
    private readonly processMotorUpgradeUseCase:ProcessMotorUpgradeUseCase,
    private readonly processMotorAdditionalUseCase:ProcessMotorAdditionalUseCase,
    private readonly emsCrtUpgradeUsecase:EmsCrtUpgradeUsecase,
    private readonly emsCrtAppUsecase:EmsCrtAppUsecase,
    private readonly invoiceUseCase:InvoiceUseCase,   

  ) {} 
  
   @Get('findtxt')
  findtxt() {
    return this.processMotorInclusdeUseCase.execute();
  }

  @Get('save/fileupgrade')
  saveFileApp() {
    return this.emsCrtUpgradeUsecase.execute();
  }

  @Get('save/fileapp')
  saveFileUpgrade() {
    return this.emsCrtAppUsecase.execute();
  }
   
  @Get('dashupgrade')
  FindinvoiceUpgrade() {
        return this.invoiceUseCase.invoiceDashboardUpgrade();
  }

  @Get('dashapp')
  FindinvoiceApp() {
        return this.invoiceUseCase.invoiceDashboardApp();
  }
 
  @SerializeOptions({
    excludePrefixes: ['_'],
  })
  @Get('invoicecount')
   async FindinvoiceCounts(
   
  ) {
/*
    const ret  = await this.invoiceUseCase.invoiceCount()
    const json = (param: any): any => {
      return JSON.stringify(
        param,
        (key, value) => (typeof value === "bigint" ? value.toString() : value) // return everything else unchanged
      );
    };
     
    return  json(ret)//BigInt.prototype.toString(await this.invoiceUseCase.invoiceCount())     
*/
    }

@Get('invoiceupgrade')
async FindinvoiceDashboard(
) {
 const ret  = await this.invoiceUseCase.invoiceDashboardUpgrade()
 return  ret;     
}

@Get('invoiceapp')
async FindinvoiceDashboardApp(

) {
 const ret  = await this.invoiceUseCase.invoiceDashboardApp()
 return  ret;     
}

@Get('invoiceinclude')
async FindinvoiceDashboardInclude(
) {
 const ret  = await this.invoiceUseCase.invoiceDashboardInclude()
 return  ret;     
}

@Get('invoicebankaccount')
async FindinvoiceDashboardBank(
) {
 const ret  = await this.invoiceUseCase.invoiceDashboardBankAccount()
 return  ret;     
}

@Get("files/app")
  async App(
    @Res() res: Response,

  ) {

    const workbook = new Workbook();
    const worksheetEms = workbook.addWorksheet("EMS_CRT_APP");
    const worksheet = workbook.addWorksheet("Plan_Extrato_Neuronio");

    worksheetEms.columns =[

      { header: "Total Score", key: "totalems"},
      { header: "Numero do Cartão", key: "nrcartao" },
      { header: "MCI", key: "mci"},
      { header: "Número da conta cartao", key: "nrcccartao"},
      { header: "Data da emissao do plastico", key: "dataEmissaoPlastico"},
      { header: "Idade", key: "idade"},
      { header: "Limite da conta", key: "limiteConta"},
      { header: "CEP", key: "cep"}, 
      { header: "Cep anterior", key: "cepAnterior"}, 
      { header: "Cidade Atual", key: "cidadeAtual"}, 
      { header: "Cidade Anterior", key: "cidadeAnterior"},  
      { header: "Bairro", key: "bairro"},
      { header: "Logradouro", key: "logradouro"},
      { header: "Complemento", key: "complemento"},
      { header: "UF", key: "uf"},         
      { header: "UF anterior", key: "ufanterior"},  
      { header: "Codigo Requisitante", key: "codigoRequisitante"},   
      { header: "Tipo Envio", key: "tipoEnvio"},
      { header: "Canal Solicitacao", key: "canalSolicitacao"},
      { header: "Data Ativacao Plastico", key: "dataAtivacaoPlastico"},    
      { header: "Agencia", key: "agencia"},    
      { header: "TS_EVT", key: "tsEvt"},     
      ]
    
    worksheet.columns = [

      { header: "Total Score", key: "total" },
      { header: "Numero do Cartão", key: "nrcartao" },
      { header: "Numero CC Cartão", key: "nrcccartao"},
      { header: "Score Correio", key: "scorreio"},
      { header: "Racional Correio", key: "rcorreio" },
      { header: "Score Local de Entrega", key: "sLocal"},
      { header: "Racional Local de Entrega", key: "rLocal" },
      { header: "Score Canal de Entrega", key: "sDevice"},
      { header: "Racional Canal de Entrega", key: "rDevice" },
      { header: "Score Favelas", key: "sfavela"},
      { header: "Racional Favelas", key: "rfavela" },
      { header: "Score Idade", key: "sIdade"},
      { header: "Racional Idade", key: "rIdade" },
      { header: "Score Limite Conta", key: "sLimite"},
      { header: "Racional Limite Conta", key: "rLimite" },
      { header: "Score Atividade", key: "sAtividade"},
      { header: "Racional Atividade", key: "rAtividade" },
      { header: "Score BiFronteira", key: "sBiFronteira"},
      { header: "Racional BiFronteira", key: "rBiFronteira" },
      { header: "Score Fronteira", key: "sFronteira"},
      { header: "Racional Fronteira", key: "rFronteira" },
      { header: "Score Rodoviarias", key: "sRodoviarias"},
      { header: "Racional Rodoviarias", key: "rRodoviarias" },
      { header: "Score Aeroportos", key: "sAeroportos"},
      { header: "Racional Aeroportos", key: "rAeroportos" },
      { header: "Score Portos", key: "sPortos"},
      { header: "Racional Portos", key: "rPortos" },           
    ];
    let fields;
      fields = await this.processMotorAppUseCase.execute();
    let data;
    let dataEms;    


    for (const index in fields) {    
      dataEms = [
        {
          totalems: fields[index].total,
          nrcartao: fields[index].cartao,
          mci: fields[index].MCI,
          nrcccartao: fields[index].numeroContaCartao,          
          dataEmissaoPlastico: fields[index].dataEmissaoPlastico,
          idade: fields[index].idade,
          limiteConta: fields[index].limiteConta,
          cep: fields[index].cep,
          cepAnterior: fields[index].cepAnterior,
          cidadeAtual: fields[index].cidadeAtual,
          cidadeAnterior: fields[index].cidadeAnterior,
          bairro: fields[index].bairro,
          logradouro: fields[index].logradouro,
          complemento: fields[index].complemento,
          uf: fields[index].uf,
          ufanterior: fields[index].ufanterior,
          codigoRequisitante: fields[index].codigoRequisitante,
          tipoEnvio: fields[index].tipoEnvio,
          canalSolicitacao: fields[index].canalSolicitacao,
          dataAtivacaoPlastico: fields[index].dataAtivacaoPlastico,          
          agencia: fields[index].agencia,
          tsEvt: fields[index].tsEvt,

        },
      ];
      dataEms.forEach((valems, _) => {
        worksheetEms.addRow(valems);
      });
    }
    
    for (const index in fields) {    
      data = [
        {
          total: fields[index].total,
          nrcartao: fields[index].cartao,
          nrcccartao: fields[index].numeroContaCartao,
          scorreio: fields[index].scoreCorreio,
          rcorreio: fields[index].racionalCorreio,
          sLocal: fields[index].scoreCorreioLocal,
          rLocal: fields[index].racionalCorreioLocal,  
          sDevice: fields[index].numeroCorreioDevice,
          rDevice:  fields[index].racionalCorreioDevice,    
          sfavela: fields[index].scoreFavelas,
          rfavela: fields[index].racionalFavelas,
          sIdade: fields[index].scoreIdade,
          rIdade: fields[index].racionalIdade,
          sLimite: fields[index].scoreLimiteConta,
          rLimite: fields[index].racionalLimiteConta,
          sAtividade: fields[index].scoreAtividade,
          rAtividade: fields[index].racionalAtividadeNumero,
          sBiFronteira: fields[index].scoreBiFronteira,
          rBiFronteira: fields[index].racionalBiFronteira,
          sFronteira: fields[index].scoreFronteira,
          rFronteira: fields[index].racionalFronteira,
          sRodoviarias: fields[index].scoreRodoviarias,
          rRodoviarias: fields[index].racionalRodoviarias,
          sAeroportos: fields[index].scoreAeroportos,
          rAeroportos: fields[index].racionalAeroportos,
          sPortos: fields[index].scorePortos,
          rPortos: fields[index].racionalPortos,       
   
        },
      ];

      
        data.forEach((val, _) => {
        worksheet.addRow(val);
      });
    }
    const buffer = await workbook.xlsx.writeBuffer();

    return res
      .set("Content-Disposition", `attachment; filename=Extrato_Neuronio_EMS_CRT_APP.xlsx`)
      .send(buffer);
  }

  @Get("files/includes")
  async includeFile(
    @Res() res: Response,

  ) {
    const workbook = new Workbook();
    const worksheetInclude = workbook.addWorksheet("INCLUSAO_CONTA_CARTAO");
    const worksheet = workbook.addWorksheet("Extrato_Neuronio");

    worksheetInclude.columns =[

      { header: "Total Score", key: "totalInclude"},
      { header: "Numero do Cartão", key: "nrcartao" },
      { header: "MCI", key: "mci"},
      { header: "Número da conta cartao", key: "nrcccartao"},
      { header: "Data da emissao do plastico", key: "dataEmissaoPlastico"},
      { header: "Idade", key: "idade"},
      { header: "Limite da conta", key: "limiteConta"},
      { header: "CEP", key: "cep"}, 
      { header: "Cep anterior", key: "cepAnterior"}, 
      { header: "Cidade Atual", key: "cidadeAtual"}, 
      { header: "Cidade Anterior", key: "cidadeAnterior"},  
      { header: "Bairro", key: "bairro"},
      { header: "Logradouro", key: "logradouro"},
      { header: "Complemento", key: "complemento"},
      { header: "UF", key: "uf"},         
      { header: "UF anterior", key: "ufanterior"},  
      { header: "Tipo Envio", key: "tipoEnvio"},
      { header: "Codigo Requisitante", key: "codigoRequisitante"},      
      { header: "Canal de Entrada", key: "entrada"},
      { header: "Data Ativacao Plastico", key: "dataAtivacaoPlastico"},    
      { header: "Restrição", key: "restricao"},    
      { header: "Descricao da Restricao", key: "descricaoRestricao"}, 
      { header: "Logradouro Anterior", key: "logradouroAnterior"},           
      { header: "Bairro Anterior", key: "bairroAnterior"},
      { header: "Complemento Anterior", key: "complementoAnterior"},      

      { header: "Data de Alteracao do Endereco do Cliente Anterior", key: "dtAlteracaoEnderecoClienteAnterior"},    
      { header: "ultimo Status da Remessa do Cartão", key: "ultimoStatusRemessaCartao"},    
      { header: "Motivo do Pedido", key: "motivopedido"},
      { header: "Data da Alteracao do Endereco do Cliente", key: "dtAlteracaoEnderecoCliente"},
      { header: "Dias Entre Alteracao do Endereco da Ativacao", key: "diasEntreAlteracaoEnderecoAtivacao"},    
      { header: "Dias Entre Emissao da Ativacao", key: "diasEntreEmissaoAtivacao"},    
      { header: "Alteracao Endereço da Emissao do Plastico", key: "alteracaoEndEmissaoPlastico"},
      { header: "Tipo de Remessa", key: "tipoRemessa"},
      { header: "tipoEmbossamento", key: "tipoEmbossamento"},    
      { header: "Canal Solicitacao", key: "canalSolicitacao"},    
      { header: "Data Abertura da Conta", key: "dataAberturaConta"},
      { header: "Codigo do Tipo do Cartao", key: "codigoTipoCartao"},       
      { header: "Descricao do Tipo do Cartao", key: "descricaoTipoCartao"},    
      { header: "Modalidade", key: "modalidade"},
      { header: "Descricao da Modalidade", key: "descricaoModalidade"},
      { header: "Bandeira", key: "bandeira"}  
      ]
    
    worksheet.columns = [

      { header: "Total Score", key: "total" },
      { header: "Numero do Cartão", key: "nrcartao" },
      { header: "Numero CC Cartão", key: "nrcccartao"},
      { header: "Score Correio", key: "scorreio"},
      { header: "Racional Correio", key: "rcorreio" },
      { header: "Score Local de Entrega", key: "sLocal"},
      { header: "Racional Local de Entrega", key: "rLocal" },
      { header: "Score Canal de Entrega", key: "sDevice"},
      { header: "Racional Canal de Entrega", key: "rDevice" },
      { header: "Score Favelas", key: "sfavela"},
      { header: "Racional Favelas", key: "rfavela" },
      { header: "Score Idade", key: "sIdade"},
      { header: "Racional Idade", key: "rIdade" },
      { header: "Score Limite Conta", key: "sLimite"},
      { header: "Racional Limite Conta", key: "rLimite" },
      { header: "Score Atividade", key: "sAtividade"},
      { header: "Racional Atividade", key: "rAtividade" },
      { header: "Score BiFronteira", key: "sBiFronteira"},
      { header: "Racional BiFronteira", key: "rBiFronteira" },
      { header: "Score Fronteira", key: "sFronteira"},
      { header: "Racional Fronteira", key: "rFronteira" },
      { header: "Score Rodoviarias", key: "sRodoviarias"},
      { header: "Racional Rodoviarias", key: "rRodoviarias" },
      { header: "Score Aeroportos", key: "sAeroportos"},
      { header: "Racional Aeroportos", key: "rAeroportos" },
      { header: "Score Portos", key: "sPortos"},
      { header: "Racional Portos", key: "rPortos" },           
    ];
    
      

    let data;
    let dataInclude;    
    let fields;
    fields = await this.processMotorInclusdeUseCase.execute();

    for (const index in fields) {    
      dataInclude = [
        {
          totalInclude: fields[index].total,
          nrcartao: fields[index].cartao,
          mci: fields[index].MCI,
          nrcccartao: fields[index].numeroContaCartao,          
          dataEmissaoPlastico: fields[index].dataEmissaoPlastico,
          idade: fields[index].idade,
          limiteConta: fields[index].limiteConta,
          cep: fields[index].cep,
          cepAnterior: fields[index].cepAnterior,
          cidadeAtual: fields[index].cidadeAtual,
          cidadeAnterior: fields[index].cidadeAnterior,
          bairro: fields[index].bairro,
          logradouro: fields[index].logradouro,
          complemento: fields[index].complemento,
          uf: fields[index].uf,
          ufanterior: fields[index].ufanterior,
          tipoEnvio: fields[index].tipoEnvio,
          codigoRequisitante: fields[index].codigoRequisitante,
          entrada: fields[index].canalEntrada,
          dataAtivacaoPlastico: fields[index].dataAtivacaoPlastico,          
          restricao: fields[index].restricao,
          descricaoRestricao: fields[index].descricaoRestricao,
          logradouroAnterior: fields[index].logradouroAnterior,
          bairroAnterior: fields[index].bairroAnterior,
          complementoAnterior: fields[index].complementoAnterior,          
          dtAlteracaoEnderecoClienteAnterior: fields[index].dtAlteracaoEnderecoClienteAnterior,          
          ultimoStatusRemessaCartao: fields[index].ultimoStatusRemessaCartao,
          motivopedido: fields[index].motivopedido,
          dtAlteracaoEnderecoCliente: fields[index].dtAlteracaoEnderecoCliente,
          diasEntreAlteracaoEnderecoAtivacao: fields[index].diasEntreAlteracaoEnderecoAtivacao,          
          diasEntreEmissaoAtivacao: fields[index].diasEntreEmissaoAtivacao,
          alteracaoEndEmissaoPlastico: fields[index].alteracaoEndEmissaoPlastico,
          tipoRemessa: fields[index].tipoRemessa,
          tipoEmbossamento: fields[index].tipoEmbossamento,          
          canalSolicitacao: fields[index].canalSolicitacao,
          dataAberturaConta: fields[index].dataAberturaConta,
          codigoTipoCartao: fields[index].codigoTipoCartao,
          descricaoTipoCartao: fields[index].descricaoTipoCartao,
          modalidade: fields[index].modalidade,
          descricaoModalidade: fields[index].descricaoModalidade,
          bandeira: fields[index].bandeira,
        },
      ];
      dataInclude.forEach((valems, _) => {
        worksheetInclude.addRow(valems);
      });
    }
    
    
    for (const index in fields) {    
      data = [
        {
          total: fields[index].total,
          nrcartao: fields[index].cartao,
          nrcccartao: fields[index].numeroContaCartao,
          scorreio: fields[index].scoreCorreio,
          rcorreio: fields[index].racionalCorreio,
          sLocal: fields[index].scoreCorreioLocal,
          rLocal: fields[index].racionalCorreioLocal,  
          sDevice: fields[index].numeroCorreioDevice,
          rDevice:  fields[index].racionalCorreioDevice,    
          sfavela: fields[index].scoreFavelas,
          rfavela: fields[index].racionalFavelas,
          sIdade: fields[index].scoreIdade,
          rIdade: fields[index].racionalIdade,
          sLimite: fields[index].scoreLimiteConta,
          rLimite: fields[index].racionalLimiteConta,
          sAtividade: fields[index].scoreAtividade,
          rAtividade: fields[index].racionalAtividadeNumero,
          sBiFronteira: fields[index].scoreBiFronteira,
          rBiFronteira: fields[index].racionalBiFronteira,
          sFronteira: fields[index].scoreFronteira,
          rFronteira: fields[index].racionalFronteira,
          sRodoviarias: fields[index].scoreRodoviarias,
          rRodoviarias: fields[index].racionalRodoviarias,
          sAeroportos: fields[index].scoreAeroportos,
          rAeroportos: fields[index].racionalAeroportos,
          sPortos: fields[index].scorePortos,
          rPortos: fields[index].racionalPortos,       
   
        },
      ];

      
        data.forEach((val, _) => {
        worksheet.addRow(val);
      });
    }
    
    const buffer = await workbook.xlsx.writeBuffer();

    return res
      .set("Content-Disposition", `attachment; filename=Extrato_Neuronio_Include.xlsx`)
      .send(buffer);
  }
  
  @Get("files/upgrade")
  async updateFile(
    @Res() res: Response,

  ) {
    const workbook = new Workbook();
    const worksheetInclude = workbook.addWorksheet("EMS_CRT_UPGRADE");
    const worksheet = workbook.addWorksheet("Extrato_Neuronio");

    worksheetInclude.columns =[

      { header: "Total Score", key: "totalInclude"},
      { header: "Numero do Cartão", key: "nrcartao" },
      { header: "MCI", key: "mci"},
      { header: "Número da conta cartao", key: "nrcccartao"},
      { header: "Data da emissao do plastico", key: "dataEmissaoPlastico"},
      { header: "Idade", key: "idade"},
      { header: "Limite da conta", key: "limiteConta"},
      { header: "CEP", key: "cep"}, 
      { header: "Cep anterior", key: "cepAnterior"}, 
      { header: "Cidade Atual", key: "cidadeAtual"}, 
      { header: "Cidade Anterior", key: "cidadeAnterior"},  
      { header: "Bairro", key: "bairro"},
      { header: "Logradouro", key: "logradouro"},
      { header: "UF", key: "uf"},         
      { header: "UF anterior", key: "ufanterior"},  
      { header: "Tipo Envio", key: "tipoEnvio"},
      { header: "Codigo Requisitante", key: "codigoRequisitante"},
      { header: "Data Ativacao Plastico", key: "dataAtivacaoPlastico"},    
      { header: "Restrição", key: "restricao"},    
      { header: "Descricao da Restricao", key: "descricaoRestricao"}, 
      { header: "Complemento", key: "complemento"},
      { header: "Logradouro Anterior", key: "logradouroAnterior"},           
      { header: "Bairro Anterior", key: "bairroAnterior"},
      { header: "Complemento Anterior", key: "complementoAnterior"},      

//      { header: "Data de Alteracao do Endereco do Cliente Anterior", key: "dtAlteracaoEnderecoClienteAnterior"},    
      { header: "ultimo Status da Remessa do Cartão", key: "ultimoStatusRemessaCartao"},    
      { header: "Motivo do Pedido", key: "motivopedido"},
      { header: "Data da Alteracao do Endereco do Cliente", key: "dtAlteracaoEnderecoCliente"},
      { header: "Dias Entre Alteracao do Endereco da Ativacao", key: "diasEntreAlteracaoEnderecoAtivacao"},    
      { header: "Dias Entre Emissao da Ativacao", key: "diasEntreEmissaoAtivacao"},    
      { header: "Alteracao Endereço da Emissao do Plastico", key: "alteracaoEndEmissaoPlastico"},
      { header: "Tipo de Remessa", key: "tipoRemessa"},
      { header: "tipoEmbossamento", key: "tipoEmbossamento"},    
      { header: "Canal Solicitacao", key: "canalSolicitacao"},    
      { header: "Data Abertura da Conta", key: "dataAberturaConta"},
      { header: "Codigo do Tipo do Cartao", key: "codigoTipoCartao"},       
      { header: "Descricao do Tipo do Cartao", key: "descricaoTipoCartao"},    
      { header: "Modalidade", key: "modalidade"},
      { header: "Descricao da Modalidade", key: "descricaoModalidade"},
      { header: "Bandeira", key: "bandeira"}  
      ]
    
    worksheet.columns = [

      { header: "Total Score", key: "total" },
      { header: "Numero do Cartão", key: "nrcartao" },
      { header: "Numero CC Cartão", key: "nrcccartao"},
      { header: "Score Correio", key: "scorreio"},
      { header: "Racional Correio", key: "rcorreio" },
      { header: "Score Local de Entrega", key: "sLocal"},
      { header: "Racional Local de Entrega", key: "rLocal" },
      { header: "Score Canal de Entrega", key: "sDevice"},
      { header: "Racional Canal de Entrega", key: "rDevice" },
      { header: "Score Favelas", key: "sfavela"},
      { header: "Racional Favelas", key: "rfavela" },
      { header: "Score Idade", key: "sIdade"},
      { header: "Racional Idade", key: "rIdade" },
      { header: "Score Limite Conta", key: "sLimite"},
      { header: "Racional Limite Conta", key: "rLimite" },
      { header: "Score Atividade", key: "sAtividade"},
      { header: "Racional Atividade", key: "rAtividade" },
      { header: "Score BiFronteira", key: "sBiFronteira"},
      { header: "Racional BiFronteira", key: "rBiFronteira" },
      { header: "Score Fronteira", key: "sFronteira"},
      { header: "Racional Fronteira", key: "rFronteira" },
      { header: "Score Rodoviarias", key: "sRodoviarias"},
      { header: "Racional Rodoviarias", key: "rRodoviarias" },
      { header: "Score Aeroportos", key: "sAeroportos"},
      { header: "Racional Aeroportos", key: "rAeroportos" },
      { header: "Score Portos", key: "sPortos"},
      { header: "Racional Portos", key: "rPortos" },           
    ];
    
      

    let data;
    let dataInclude;    
    let fields;
    fields = await this.processMotorUpgradeUseCase.execute();

    for (const index in fields) {    
      dataInclude = [
        {
          totalInclude: fields[index].total,
          nrcartao: fields[index].cartao,
          mci: fields[index].MCI,
          nrcccartao: fields[index].numeroContaCartao,          
          dataEmissaoPlastico: fields[index].dataEmissaoPlastico,
          idade: fields[index].idade,
          limiteConta: fields[index].limiteConta,
          cep: fields[index].cep,
          cepAnterior: fields[index].cepAnterior,
          cidadeAtual: fields[index].cidadeAtual,
          cidadeAnterior: fields[index].cidadeAnterior,
          bairro: fields[index].bairro,
          logradouro: fields[index].logradouro,
          complemento: fields[index].complemento,
          uf: fields[index].uf,
          ufanterior: fields[index].ufanterior,
          tipoEnvio: fields[index].tipoEnvio,
          codigoRequisitante: fields[index].codigoRequisitante,
//          entrada: fields[index].canalEntrada,
          dataAtivacaoPlastico: fields[index].dataAtivacaoPlastico,          
          restricao: fields[index].restricao,
          descricaoRestricao: fields[index].descricaoRestricao,
          logradouroAnterior: fields[index].logradouroAnterior,
          bairroAnterior: fields[index].bairroAnterior,
          complementoAnterior: fields[index].complementoAnterior,          
      //    dtAlteracaoEnderecoClienteAnterior: fields[index].dtAlteracaoEnderecoClienteAnterior,          
          ultimoStatusRemessaCartao: fields[index].ultimoStatusRemessaCartao,
          motivopedido: fields[index].motivopedido,
          dtAlteracaoEnderecoCliente: fields[index].dtAlteracaoEnderecoCliente,
          diasEntreAlteracaoEnderecoAtivacao: fields[index].diasEntreAlteracaoEnderecoAtivacao,          
          diasEntreEmissaoAtivacao: fields[index].diasEntreEmissaoAtivacao,
          alteracaoEndEmissaoPlastico: fields[index].alteracaoEndEmissaoPlastico,
          tipoRemessa: fields[index].tipoRemessa,
          tipoEmbossamento: fields[index].tipoEmbossamento,          
          canalSolicitacao: fields[index].canalSolicitacao,
          dataAberturaConta: fields[index].dataAberturaConta,
          codigoTipoCartao: fields[index].codigoTipoCartao,
          descricaoTipoCartao: fields[index].descricaoTipoCartao,
          modalidade: fields[index].modalidade,
          descricaoModalidade: fields[index].descricaoModalidade,
          bandeira: fields[index].bandeira,
        },
      ];
      dataInclude.forEach((valems, _) => {
        worksheetInclude.addRow(valems);
      });
    }
    
    
    for (const index in fields) {    
      data = [
        {
          total: fields[index].total,
          nrcartao: fields[index].cartao,
          nrcccartao: fields[index].numeroContaCartao,
          scorreio: fields[index].scoreCorreio,
          rcorreio: fields[index].racionalCorreio,
          sLocal: fields[index].scoreCorreioLocal,
          rLocal: fields[index].racionalCorreioLocal,  
          sDevice: fields[index].numeroCorreioDevice,
          rDevice:  fields[index].racionalCorreioDevice,    
          sfavela: fields[index].scoreFavelas,
          rfavela: fields[index].racionalFavelas,
          sIdade: fields[index].scoreIdade,
          rIdade: fields[index].racionalIdade,
          sLimite: fields[index].scoreLimiteConta,
          rLimite: fields[index].racionalLimiteConta,
          sAtividade: fields[index].scoreAtividade,
          rAtividade: fields[index].racionalAtividadeNumero,
          sBiFronteira: fields[index].scoreBiFronteira,
          rBiFronteira: fields[index].racionalBiFronteira,
          sFronteira: fields[index].scoreFronteira,
          rFronteira: fields[index].racionalFronteira,
          sRodoviarias: fields[index].scoreRodoviarias,
          rRodoviarias: fields[index].racionalRodoviarias,
          sAeroportos: fields[index].scoreAeroportos,
          rAeroportos: fields[index].racionalAeroportos,
          sPortos: fields[index].scorePortos,
          rPortos: fields[index].racionalPortos,       
   
        },
      ];

      
        data.forEach((val, _) => {
        worksheet.addRow(val);
      });
    }
    
    const buffer = await workbook.xlsx.writeBuffer();

    return res
      .set("Content-Disposition", `attachment; filename=Extrato_Neuronio_upgrade.xlsx`)
      .send(buffer);
  }


  ////fgefheigut

  @Get("files/additional")
  async additionalFile(
    @Res() res: Response,

  ) {
    const workbook = new Workbook();
    const worksheetInclude = workbook.addWorksheet("INCLUSAO_CONTA_CARTAO");
    const worksheet = workbook.addWorksheet("Extrato_Neuronio");

    worksheetInclude.columns =[

      { header: "Total Score", key: "totalInclude"},
      { header: "Numero do Cartão", key: "nrcartao" },
      { header: "MCI", key: "mci"},
      { header: "Número da conta cartao", key: "nrcccartao"},
      { header: "Data da emissao do plastico", key: "dataEmissaoPlastico"},
      { header: "Idade", key: "idade"},
      { header: "Limite da conta", key: "limiteConta"},
      { header: "CEP", key: "cep"}, 
      { header: "Cep anterior", key: "cepAnterior"}, 
      { header: "Cidade Atual", key: "cidadeAtual"}, 
      { header: "Cidade Anterior", key: "cidadeAnterior"},  
      { header: "Bairro", key: "bairro"},
      { header: "Logradouro", key: "logradouro"},      
      { header: "UF", key: "uf"},         
      { header: "UF anterior", key: "ufanterior"},  
      { header: "Tipo Envio", key: "tipoEnvio"},
      { header: "Codigo Requisitante", key: "codigoRequisitante"},
      { header: "Data Ativacao Plastico", key: "dataAtivacaoPlastico"},    
      { header: "Restrição", key: "restricao"},    
      { header: "Descricao da Restricao", key: "descricaoRestricao"},
      { header: "Complemento", key: "complemento"}, 
      { header: "Logradouro Anterior", key: "logradouroAnterior"},           
      { header: "Bairro Anterior", key: "bairroAnterior"},
      { header: "Complemento Anterior", key: "complementoAnterior"},      

//      { header: "Data de Alteracao do Endereco do Cliente Anterior", key: "dtAlteracaoEnderecoClienteAnterior"},    
      { header: "ultimo Status da Remessa do Cartão", key: "ultimoStatusRemessaCartao"},    
      { header: "Motivo do Pedido", key: "motivopedido"},
      { header: "Data da Alteracao do Endereco do Cliente", key: "dtAlteracaoEnderecoCliente"},
      { header: "Dias Entre Alteracao do Endereco da Ativacao", key: "diasEntreAlteracaoEnderecoAtivacao"},    
      { header: "Dias Entre Emissao da Ativacao", key: "diasEntreEmissaoAtivacao"},    
      { header: "Alteracao Endereço da Emissao do Plastico", key: "alteracaoEndEmissaoPlastico"},
      { header: "Tipo de Remessa", key: "tipoRemessa"},
      { header: "tipoEmbossamento", key: "tipoEmbossamento"},    
      { header: "Canal Solicitacao", key: "canalSolicitacao"},    
      { header: "Data Abertura da Conta", key: "dataAberturaConta"},
      { header: "Codigo do Tipo do Cartao", key: "codigoTipoCartao"},       
      { header: "Descricao do Tipo do Cartao", key: "descricaoTipoCartao"},    
      { header: "Modalidade", key: "modalidade"},
      { header: "Descricao da Modalidade", key: "descricaoModalidade"},
      { header: "Bandeira", key: "bandeira"},
      { header: "Agencia", key: "agencia"},    
      { header: "TS_EVT", key: "tsEvt"},  
      ]
    
    worksheet.columns = [

      { header: "Total Score", key: "total" },
      { header: "Numero do Cartão", key: "nrcartao" },
      { header: "Numero CC Cartão", key: "nrcccartao"},
      { header: "Score Correio", key: "scorreio"},
      { header: "Racional Correio", key: "rcorreio" },
      { header: "Score Local de Entrega", key: "sLocal"},
      { header: "Racional Local de Entrega", key: "rLocal" },
      { header: "Score Canal de Entrega", key: "sDevice"},
      { header: "Racional Canal de Entrega", key: "rDevice" },
      { header: "Score Favelas", key: "sfavela"},
      { header: "Racional Favelas", key: "rfavela" },
      { header: "Score Idade", key: "sIdade"},
      { header: "Racional Idade", key: "rIdade" },
      { header: "Score Limite Conta", key: "sLimite"},
      { header: "Racional Limite Conta", key: "rLimite" },
      { header: "Score Atividade", key: "sAtividade"},
      { header: "Racional Atividade", key: "rAtividade" },
      { header: "Score BiFronteira", key: "sBiFronteira"},
      { header: "Racional BiFronteira", key: "rBiFronteira" },
      { header: "Score Fronteira", key: "sFronteira"},
      { header: "Racional Fronteira", key: "rFronteira" },
      { header: "Score Rodoviarias", key: "sRodoviarias"},
      { header: "Racional Rodoviarias", key: "rRodoviarias" },
      { header: "Score Aeroportos", key: "sAeroportos"},
      { header: "Racional Aeroportos", key: "rAeroportos" },
      { header: "Score Portos", key: "sPortos"},
      { header: "Racional Portos", key: "rPortos" },           
    ];
    
      

    let data;
    let dataInclude;    
    let fields;
    fields = await this.processMotorAdditionalUseCase.execute();

    for (const index in fields) {    
      dataInclude = [
        {
          totalInclude: fields[index].total,
          nrcartao: fields[index].cartao,
          mci: fields[index].MCI,
          nrcccartao: fields[index].numeroContaCartao,          
          dataEmissaoPlastico: fields[index].dataEmissaoPlastico,
          idade: fields[index].idade,
          limiteConta: fields[index].limiteConta,
          cep: fields[index].cep,
          cepAnterior: fields[index].cepAnterior,
          cidadeAtual: fields[index].cidadeAtual,
          cidadeAnterior: fields[index].cidadeAnterior,
          bairro: fields[index].bairro,
          logradouro: fields[index].logradouro,          
          uf: fields[index].uf,
          ufanterior: fields[index].ufanterior,
          tipoEnvio: fields[index].tipoEnvio,
          codigoRequisitante: fields[index].codigoRequisitante,
          dataAtivacaoPlastico: fields[index].dataAtivacaoPlastico,          
          restricao: fields[index].restricao,
          descricaoRestricao: fields[index].descricaoRestricao,
          complemento: fields[index].complemento,
          logradouroAnterior: fields[index].logradouroAnterior,
          bairroAnterior: fields[index].bairroAnterior,
          complementoAnterior: fields[index].complementoAnterior,          
 //         dtAlteracaoEnderecoClienteAnterior: fields[index].dtAlteracaoEnderecoClienteAnterior,          
          ultimoStatusRemessaCartao: fields[index].ultimoStatusRemessaCartao,
          motivopedido: fields[index].motivopedido,
          dtAlteracaoEnderecoCliente: fields[index].dtAlteracaoEnderecoCliente,
          diasEntreAlteracaoEnderecoAtivacao: fields[index].diasEntreAlteracaoEnderecoAtivacao,          
          diasEntreEmissaoAtivacao: fields[index].diasEntreEmissaoAtivacao,
          alteracaoEndEmissaoPlastico: fields[index].alteracaoEndEmissaoPlastico,
          tipoRemessa: fields[index].tipoRemessa,
          tipoEmbossamento: fields[index].tipoEmbossamento,          
          canalSolicitacao: fields[index].canalSolicitacao,
          dataAberturaConta: fields[index].dataAberturaConta,
          codigoTipoCartao: fields[index].codigoTipoCartao,
          descricaoTipoCartao: fields[index].descricaoTipoCartao,
          modalidade: fields[index].modalidade,
          descricaoModalidade: fields[index].descricaoModalidade,
          bandeira: fields[index].bandeira,
          agencia: fields[index].agencia,
          tsEvt: fields[index].tsEvt,
        },
      ];
      dataInclude.forEach((valems, _) => {
        worksheetInclude.addRow(valems);
      });
    }
    
    
    for (const index in fields) {    
      data = [
        {
          total: fields[index].total,
          nrcartao: fields[index].cartao,
          nrcccartao: fields[index].numeroContaCartao,
          scorreio: fields[index].scoreCorreio,
          rcorreio: fields[index].racionalCorreio,
          sLocal: fields[index].scoreCorreioLocal,
          rLocal: fields[index].racionalCorreioLocal,  
          sDevice: fields[index].numeroCorreioDevice,
          rDevice:  fields[index].racionalCorreioDevice,    
          sfavela: fields[index].scoreFavelas,
          rfavela: fields[index].racionalFavelas,
          sIdade: fields[index].scoreIdade,
          rIdade: fields[index].racionalIdade,
          sLimite: fields[index].scoreLimiteConta,
          rLimite: fields[index].racionalLimiteConta,
          sAtividade: fields[index].scoreAtividade,
          rAtividade: fields[index].racionalAtividadeNumero,
          sBiFronteira: fields[index].scoreBiFronteira,
          rBiFronteira: fields[index].racionalBiFronteira,
          sFronteira: fields[index].scoreFronteira,
          rFronteira: fields[index].racionalFronteira,
          sRodoviarias: fields[index].scoreRodoviarias,
          rRodoviarias: fields[index].racionalRodoviarias,
          sAeroportos: fields[index].scoreAeroportos,
          rAeroportos: fields[index].racionalAeroportos,
          sPortos: fields[index].scorePortos,
          rPortos: fields[index].racionalPortos,       
   
        },
      ];

      
        data.forEach((val, _) => {
        worksheet.addRow(val);
      });
    }
    
    const buffer = await workbook.xlsx.writeBuffer();

    return res
      .set("Content-Disposition", `attachment; filename=Extrato_Neuronio_additional.xlsx`)
      .send(buffer);
  }
}
