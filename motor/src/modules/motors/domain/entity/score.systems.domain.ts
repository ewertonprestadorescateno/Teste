import { Entity } from "@shared/domain/Entity";
  import { ApiProperty } from "@nestjs/swagger";
import { UniqueEntityID } from "@shared/domain/UniqueEntityID";
  
export interface ScoreSystemsProps {
  id?: UniqueEntityID;
  cartao?: string;
  mci?: string;
  nrcontacartao?: string;
  dataemissao?: string;  
  tipoarquivo?: string;  
  regioesfavelas?: string;
  regioescorreios?: string;  
  total?: number
  createdBy?: string;
  createdAt?: Date;
  status?: string;
  parametrizado?:string;
  cep?:string;
  idade?:number;
  limiteconta?:number;
  cepanterior?:string;
  cidadeatual?:string;
  bairro?:string;
  cidadeanterior?:string;
  logradouro?:string;
  uf?:string;
  uf_anterior?:string;
  motivopedido?:string;
  entrega?:string;
  data_ativacao?: Date;
  descricao_modalidade?:string;
  canal_solicitacao?:string;
  canal_entrada?:string;
  dtprocessamento?:Date;
  alteracao_endereco_emissao_plastico?:number;
}

export class ScoreSystemsDomain extends Entity<ScoreSystemsProps> {
  headerLayout: string[];
  private constructor(props: ScoreSystemsProps, id?: string) {
    super(props, id);
  }

  static create(props: ScoreSystemsProps, id?: string) {
    return new ScoreSystemsDomain(props, id);
  }

  @ApiProperty()
  get cartao(): string {
    return this.props.cartao;
  }

  @ApiProperty()
  get mci(): string {
    return this.props.mci;
  }

  @ApiProperty()
  get nrcontacartao(): string {
    return this.props.nrcontacartao;
  }

  @ApiProperty()
  get dataemissao(): string {
    return this.props.dataemissao;
  } 

  @ApiProperty()
  get tipoarquivo(): string {
    return this.props.tipoarquivo;
  }
 
  @ApiProperty()
  get regioesfavelas(): string {
    return this.props.regioesfavelas;
  }

  @ApiProperty()
  get regioescorreios(): string {
    return this.props.regioescorreios;
  }

  @ApiProperty()
  get total(): number {
    return this.props.total;
  } 

  @ApiProperty()
  get createdBy(): String {
    return this.props.createdBy;
  } 
  
  @ApiProperty()
  get createdAt(): Date {
    return this.props.createdAt;
  } 

  @ApiProperty()
  get status(): string {
    return this.props.status;
  } 

  @ApiProperty()
  get parametrizado(): string {
    return this.props.parametrizado;
  } 

  @ApiProperty()
  get cep(): string {
    return this.props.cep;
  } 

  @ApiProperty()
  get idade(): number {
    return this.props.idade;
  } 

  @ApiProperty()
  get limiteconta(): number {
    return this.props.limiteconta;
  } 

  @ApiProperty()
  get dtProcessamento(): Date {
    return this.props.dtprocessamento;
  } 

  @ApiProperty()
  get cidadeatual(): string {
    return this.props.cidadeatual;
  } 

  @ApiProperty()
  get cidadeanterior(): string {
    return this.props.cidadeanterior;
  } 

  @ApiProperty()
  get bairro(): string {
    return this.props.bairro;
  } 

  @ApiProperty()
  get logradouro(): string {
    return this.props.logradouro;
  } 

  @ApiProperty()
  get uf(): string {
    return this.props.uf;
  } 

  @ApiProperty()
  get uf_anterior(): string {
    return this.props.uf_anterior;
  } 

  @ApiProperty()
  get motivopedido(): string {
    return this.props.motivopedido;
  } 

  @ApiProperty()
  get entrega(): string {
    return this.props.entrega;
  } 

  @ApiProperty()
  get data_ativacao(): Date {
    return this.props.data_ativacao;
  } 

  @ApiProperty()
  get descricao_modalidade(): string {
    return this.props.descricao_modalidade;
  } 

  @ApiProperty()
  get canal_solicitacao(): string {
    return this.props.canal_solicitacao;
  } 

  @ApiProperty()
  get canal_entrada(): string {
    return this.props.canal_entrada;
  } 

  @ApiProperty()
  get cepanterior(): string {
    return this.props.cepanterior;
  } 

  @ApiProperty()
  get alteracao_endereco_emissao_plastico(): number {
    return this.props.alteracao_endereco_emissao_plastico;
  }  

}
