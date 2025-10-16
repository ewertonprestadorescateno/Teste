import { Entity } from "@shared/domain/Entity";
  import { ApiProperty } from "@nestjs/swagger";
import { UniqueEntityID } from "@shared/domain/UniqueEntityID";
  
export interface IncludePlanProps {
    id?: UniqueEntityID;
    cartao?: string;
    mci?: string;
    nrcontacartao?: string;
    dtemissaoplastico?: string;  
    idade?: string;
    limiteconta?: string;
    cep?: string;
    cepanterior?: string;
    cidadeatual?: string;
    cidadeanterior?: string;
    bairro?: string;
    logradouro?: string;
    uf?: string;
    municipiosbi?: string;
    municipios?: string;
    regioesaeroportos?: string;
    regioesportos?: string;
    regioesrodoviarias?: string;
    regioesfavelas?: string;
    regioescorreios?: string;
    atividade?: string;
    total?: string
}

export class IncludePlanDomain extends Entity<IncludePlanProps> {
  headerLayout: string[];
  private constructor(props: IncludePlanProps, id?: string) {
    super(props, id);
  }

  static create(props: IncludePlanProps, id?: string) {
    return new IncludePlanDomain(props, id);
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
  get dtemissaoplastico(): string {
    return this.props.dtemissaoplastico;
  }  
  @ApiProperty()
  get idade(): string {
    return this.props.idade;
  }

  @ApiProperty()
  get limiteconta(): string {
    return this.props.limiteconta;
  }

 
  @ApiProperty()
  get cepanterior(): string {
    return this.props.cepanterior;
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
  get municipiosbi(): string {
    return this.props.municipiosbi;
  }

  @ApiProperty()
  get municipios(): string {
    return this.props.municipios;
  }

  @ApiProperty()
  get regioesaeroportos(): string {
    return this.props.regioesaeroportos;
  }

  @ApiProperty()
  get regioesportos(): string {
    return this.props.regioesportos;
  }

  @ApiProperty()
  get regioesrodoviarias(): string {
    return this.props.regioesrodoviarias;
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
  get atividade(): string {
    return this.props.atividade;
  } 

  @ApiProperty()
  get cep(): string {
    return this.props.cep;
  } 

  @ApiProperty()
  get total(): string {
    return this.props.total;
  } 
  @ApiProperty()
  get uf(): string {
    return this.props.uf;
  } 
  
}
