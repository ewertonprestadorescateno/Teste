
export type ScoreTotal = {
  dataemissao:string;  
  total: number;
};

export type HighScore = {
  id: string;
  cartao: string;
  numerocartao: string;
  status: string;
  total:string;
};

export type UserForm = {
  userName: string;
  userPassword:string
};


export type CustomerField = {
  id: string;
  cartao: string;
  nrcontacartao: string;
  mci:string;
  dataemissao:string;
  status: string;
  regioesfavelas:string;
  regioescorreios:string;
  regioesaeroportos:string;
  regioesportos:string;
  municipios:string;
  municipiosbi:string;
  atividades:string;
  regioesrodoviarias:string;
  tipoarquivo:string;
  idade:string;
  saldo:string;  
  total:string;
  canal_entrada:string;
  entrega:string;
  alteracao_endereco_emissao_plastico:number;
  limiteconta:number;
  cepanterior:string;
  cidadeatual:string;
  bairro:string;
  cidadeanterior:string;
  logradouro:string;
  uf:string;
  uf_anterior:string;
  motivopedido:string;
  data_ativacao: Date;
  descricao_modalidade:string;
  canal_solicitacao:string;  
  dtprocessamento:Date;
  cep:string;
  
};

export type InvoiceForm = {
  id: string;
  cartao: string;
  numerocartao: string; 
  total:string;
  status: 'Em analise' | 'Rejeitado';
  }[]

  export type StatesBack = {
  
    uf: string; 
   
    }

    export type CitiesBack = {
     cidadeatual: string;
     uf: string;
    }[]
  



