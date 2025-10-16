import { Injectable } from '@nestjs/common'
import * as fs from 'fs';
import * as path from 'path';
import { ScoreTablesRepository } from '../../infra/repository/motors.score.tables.repository';


@Injectable()
export class ProcessMotorAdditionalUseCase{
    constructor(private readonly scoreTablesRepository: ScoreTablesRepository ) {}

    async execute(){
    const array =  (await this.readFileAdicional()).toString().split("\n"); 
    const promises = [];
  
    for(let i = 1; i <= array.length -2; i++) { 
 
    promises.push(await this.makeFileAdicional(array[i]))
    }
     return await promises;     
}

    async readFileAdicional(){
      const filePath = path.join('/tmp/EMS_CRT_INCLUSAO_ADICIONAL.csv');
//    const filePath = path.join('/Cateno/InputClients/EMS_CRT_INCLUSAO_ADICIONAL.csv');
    const configFIle = fs.readFileSync(filePath, {encoding: 'latin1'});

    return configFIle.toString()
   }

  async  makeFileAdicional(linha: string){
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
    let racionalCorreioNumero = "Entrega sem restrições";
    let racionalFavelasNumero = "Não se trata de endereço em região de Favelas";
    let racionalIdadeNumero = "Idade fora do risco, estimativa BACEN";
    let racionalLimiteContaNumero = "Cliente possui limite";   
    let racionalAtividadeNumero = "Atividade sem restrição sem restrições";
    let racionalBiFronteira = "Municipio não faz parte de Fronteiras";
    let racionalFronteira = "Municipio não faz parte de Fronteiras";
    let racionalRodoviarias = "Localização não faz parte de rodoviárias";
    let racionalAeroportos = "Localização não faz parte de Aeroportos";
    let racionalPortos = "Localização não faz parte de Portos";
    let racionalCorreioLocal = "O cliente irá retirar na agência, não solicitou entrega no endereço";
    let racionalCorreioDevice = "Canal do pedido sem ocorrencia"; 

    let resultCorreios =  await this.scoreTablesRepository.findCorreios(formatLine[6])
    if(resultCorreios.toString().length > 1 ){
     numeroCorreio = 10;
     numeroatividade = 1;
       racionalCorreioNumero = "O CEP de destino está temporariamente sem entrega domiciliar."
       racionalAtividadeNumero = "AGENCIAMENTO DE CARGAS, Melhores práticas de mercado (Fraudes Eletrônicas, Fisicas, tráfico de drogas, tráfico de armas e munições e contrabando)"
       total = total + numeroCorreio
       total = total + numeroatividade

     if(formatLine[14].trim() === "Envio  pelo  Correio" ){
        numeroCorreioLocal = 10,
        racionalCorreioLocal = "Não é plausivél a solicitação, o correio não entrega neste no local"
        total = total + numeroCorreioLocal
     }
/*       
      if(formatLine[30].trim() === "Solicitação de segunda via (APP Ourocard-E)" ){
        numeroCorreioDevice = 8,
        racionalCorreioDevice = "Risco de fraude visto que a solicitação é efetuada por um App, não na agência do cliente"
        total = total +  numeroCorreioDevice
     }     
*/
     }     

    let resultFavelas =  await this.scoreTablesRepository.findFavelas(formatLine[6])
    if(resultFavelas.toString().length > 1 ){
     numerofavela = 10;
     racionalFavelasNumero = "Diretriz BACEN considerando as melhores práticas/exeperiência de mercado."
     total = total +  numerofavela
  }

  let resultBiFronteiras =  await this.scoreTablesRepository.findMunicipiosBiFronteira(formatLine[6])
  
  if(resultBiFronteiras.toString().length > 1 ){
  
    numeroBiFronteira = 2;
   racionalBiFronteira = "Possibilidade de atuação do crime organizado, Diretriz Bacen."
   total = total +  numeroBiFronteira
  }

let resultFronteiras =  await this.scoreTablesRepository.findMunicipiosFronteira(formatLine[6])
  
  if(resultFronteiras.toString().length > 1 ){
   numeroFronteira = 1;
   racionalFronteira = "Possibilidade de atuação do crime organizado, Diretriz Bacen."
   total = total + numeroFronteira
}

let resultRodoviarias =  await this.scoreTablesRepository.findRodoviarias(formatLine[6])
if(resultRodoviarias.toString().length > 1 ){
  
  numeroRodoviarias = 2;
 racionalRodoviarias = "Possibilidade de atuação do crime organizado, hackers, coação ao individuo, Diretriz Bacen."
total = total + numeroRodoviarias
}

let resultAeroportos =  await this.scoreTablesRepository.findAeropostos(formatLine[6])
if(resultAeroportos.toString().length > 1 ){
  
 numeroAeroportos = 2;
 racionalAeroportos = "Possibilidade de atuação do crime organizado, hackers, redes de comunicação abertas, Diretriz Bacen."
 total = total + numeroAeroportos
}

let resultPortos =  await this.scoreTablesRepository.findPortos(formatLine[6])
if(resultPortos.toString().length > 1 ){
 numeroPortos = 1;
 racionalPortos = "Possibilidade de atuação do crime organizado, hackers, redes de comunicação abertas, Diretriz Bacen."
total = total + numeroPortos
} 



    let idade:number = parseInt(formatLine[4])

  if (idade >= 65 && idade <= 110 ){
     numeroidade = 2;
     racionalIdadeNumero = "Idade propensa a ser influenciada para fraudes no mercado financeiro, Diretriz BACEN ."
    total = total + numeroidade
  }

  let limiteConta:number = parseInt(formatLine[5])
  if (limiteConta > 30000 ){
     numeroLimiteConta = 3;
     racionalLimiteContaNumero = "Risco por falta de limite de credito, estimativa BACEN."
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
        uf: formatLine[12],
        ufanterior: formatLine[13],
        tipoEnvio: formatLine[14],
        codigoRequisitante: formatLine[15],      
        dataAtivacaoPlastico: formatLine[16],
        restricao: formatLine[17],
        descricaoRestricao: formatLine[18],//
        complemento: formatLine[19],
        logradouroAnterior:formatLine[20],
        bairroAnterior: formatLine[21],
        complementoAnterior: formatLine[22],
  //      dtAlteracaoEnderecoClienteAnterior: formatLine[24],
        ultimoStatusRemessaCartao : formatLine[23],        
        motivopedido: formatLine[24],
        dtAlteracaoEnderecoCliente: formatLine[25],
        diasEntreAlteracaoEnderecoAtivacao:formatLine[26],
        diasEntreEmissaoAtivacao: formatLine[27],
        alteracaoEndEmissaoPlastico: formatLine[28],
        tipoRemessa:formatLine[29],
        tipoEmbossamento: formatLine[30],
        canalSolicitacao: formatLine[31],
        dataAberturaConta: formatLine[32], 
        codigoTipoCartao: formatLine[33], 
        descricaoTipoCartao:formatLine[34],
        modalidade:formatLine[35],
        descricaoModalidade:formatLine[36],
        bandeira:formatLine[37],
        agencia: formatLine[38],
        tsEvt: formatLine[39],
        scoreCorreio: numeroCorreio + numeroCorreioDevice + numeroCorreioLocal + numeroatividade,
        racionalCorreio: racionalCorreioNumero,
        scoreCorreioLocal: numeroCorreioLocal,
        racionalCorreioLocal: racionalCorreioLocal,
        numeroCorreioDevice: numeroCorreioDevice,
        racionalCorreioDevice:racionalCorreioDevice,
        scoreFavelas: numerofavela,
        racionalFavelas: racionalFavelasNumero,
        scoreIdade: numeroidade,
        racionalIdade: racionalIdadeNumero,
        scoreLimiteConta: numeroLimiteConta,
        racionalLimiteConta: racionalLimiteContaNumero,
        scoreAtividade: numeroatividade,
        racionalAtividadeNumero: racionalAtividadeNumero,
        scoreBiFronteira: numeroBiFronteira,
        racionalBiFronteira: racionalBiFronteira,
        scoreFronteira: numeroFronteira + numeroBiFronteira,
        racionalFronteira: racionalFronteira,
        scoreRodoviarias: numeroRodoviarias,
        racionalRodoviarias: racionalRodoviarias,
        scoreAeroportos: numeroAeroportos,
        racionalAeroportos: racionalAeroportos,
        scorePortos: numeroPortos,
        racionalPortos: racionalPortos
       
    })
    return plan;
     } 
}
