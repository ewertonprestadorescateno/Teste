import { Injectable } from '@nestjs/common';
import { IncludePlanRepository } from '../repository/include/create.include.submission.plan.repository';

@Injectable()
export class ReadFileService{   

    constructor(private readonly includePlanRepository: IncludePlanRepository ) {}

        async  makeFileCVS(linha: string){
        const formatLine = linha.split(";")
    
        let total =0 
        let numeroCorreio = 0;
        let numeroCorreioLocal = 0;
        let numeroCorreioDevice = 0;
        let numerofavela = 0;
        let numeroidade = 0;
        let numeroatividade = 0;
        let numeroLimiteConta = 0;
        let numeroBiFronteira = 0;
        let numeroFronteira = 0;
        let numeroRodoviarias = 0;
        let numeroAeroportos = 0;
        let numeroPortos = 0;

        let resultCorreios =  await this.includePlanRepository.findCorreios(formatLine[6])
        if(resultCorreios.toString().length > 1 ){
         
          numeroCorreio = 10;
          numeroatividade = 1
         
          total = total + numeroCorreio
          total = total + numeroatividade
    
         if(formatLine[15].trim() === "Envio  pelo  Correio" ){
            numeroCorreioLocal = 10,  
            total = total + numeroCorreioLocal
         }
          
    
         }     
    
        let resultFavelas =  await this.includePlanRepository.findFavelas(formatLine[6])
        if(resultFavelas.toString().length > 1 ){
        numerofavela = 10;
         total = total +  numerofavela
      }
    
      let resultBiFronteiras =  await this.includePlanRepository.findMunicipiosBiFronteira(formatLine[6])
      
      if(resultBiFronteiras.toString().length > 1 ){
      
         numeroBiFronteira = 2;
       
       total = total +  numeroBiFronteira
      }
    
    let resultFronteiras =  await this.includePlanRepository.findMunicipiosFronteira(formatLine[6])
      
      if(resultFronteiras.toString().length > 1 ){
       numeroFronteira = 1;
       total = total + numeroFronteira
    }
    
    let resultRodoviarias =  await this.includePlanRepository.findRodoviarias(formatLine[6])
    if(resultRodoviarias.toString().length > 1 ){
      
      numeroRodoviarias = 2;
    total = total + numeroRodoviarias
    }
    
    let resultAeroportos =  await this.includePlanRepository.findAeropostos(formatLine[6])
    if(resultAeroportos.toString().length > 1 ){
      
     numeroAeroportos = 2;
     total = total + numeroAeroportos
    }
    
    let resultPortos =  await this.includePlanRepository.findPortos(formatLine[6])
    if(resultPortos.toString().length > 1 ){
     numeroPortos = 1;
    total = total + numeroPortos
    }
    
    let idade:number = parseInt(formatLine[4])
    
      if (idade >= 65 && idade <= 110 ){
         numeroidade = 2;

        total = total + numeroidade
      }
    
      let limiteConta:number = parseInt(formatLine[5])
      if (limiteConta > 60000 ){
         numeroLimiteConta = 5;
    
        total = total + numeroLimiteConta
      }  
         const plan = ({
            total:total,
            cartao: formatLine[0],
            MCI: formatLine[1],                
            numeroContaCartao: formatLine[2],
            dataEmissaoPlastico: formatLine[3],
            idade: formatLine[4],
            limiteConta:formatLine[5],
            cep:formatLine[6],
            cepAnterior:formatLine[7],
            cidadeAtual:formatLine[8],
            cidadeAnterior: formatLine[9],
            bairro: formatLine[10],
            logradouro: formatLine[11],
            complemento: formatLine[12],
            uf: formatLine[13],
            ufanterior: formatLine[14],
            tipoEnvio: formatLine[15],
            codigoRequisitante: formatLine[16],
            canalEntrada: formatLine[17],      
            dataAtivacaoPlastico: formatLine[18],
            restricao: formatLine[19],
            descricaoRestricao: formatLine[20],//
            logradouroAnterior:formatLine[21],
            bairroAnterior: formatLine[22],
            complementoAnterior: formatLine[23],
            dtAlteracaoEnderecoClienteAnterior: formatLine[24],
            ultimoStatusRemessaCartao : formatLine[25],        
            motivopedido: formatLine[26],
            dtAlteracaoEnderecoCliente: formatLine[27],
            diasEntreAlteracaoEnderecoAtivacao:formatLine[28],
            diasEntreEmissaoAtivacao: formatLine[29],
            alteracaoEndEmissaoPlastico: formatLine[30],
            tipoRemessa:formatLine[31],
            tipoEmbossamento: formatLine[32],
            canalSolicitacao: formatLine[33],
            dataAberturaConta: formatLine[34], 
            codigoTipoCartao: formatLine[35], 
            descricaoTipoCartao:formatLine[36],
            modalidade:formatLine[37],
            descricaoModalidade:formatLine[38],
            bandeira:formatLine[39],
            scoreCorreio: numeroCorreio + numeroCorreioDevice + numeroCorreioLocal + numeroatividade,
            scoreCorreioLocal: numeroCorreioLocal,
            numeroCorreioDevice: numeroCorreioDevice,
            scoreFavelas: numerofavela,
            scoreIdade: numeroidade,
            scoreLimiteConta: numeroLimiteConta,
            scoreAtividade: numeroatividade,
            scoreBiFronteira: numeroBiFronteira,
            scoreFronteira: numeroFronteira + numeroBiFronteira,
            scoreRodoviarias: numeroRodoviarias,
            scoreAeroportos: numeroAeroportos,
            scorePortos: numeroPortos,
        })
        return plan;
         } 

}