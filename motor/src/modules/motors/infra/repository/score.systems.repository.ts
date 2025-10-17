import { Injectable } from '@nestjs/common';
import { BaseRepository } from '@shared/core/base.repository';
import { PrismaRepository } from '@shared/infra/database/prisma/PrismaRepository';
import { ScoreSystemsMapper } from '../../application/mappers/score.systems.mapper';
import { ScoreSystemsDomain } from '../../domain/entity/score.systems.domain';
import { score_sistema } from '@prisma/client';
import { format } from 'date-fns';


@Injectable()
export class ScoreSystemsRepository extends BaseRepository{

    constructor(private prismaInvoiceRepository: PrismaRepository) {
        super(prismaInvoiceRepository, "scoresystems", true);
      }

   async save(ems: ScoreSystemsDomain){
      
        const existingCard = 
        await this.prisma.score_sistema.findFirst({ 
          where: { cartao:ems.cartao, tipoarquivo:ems.tipoarquivo}                  
        });

        if (!existingCard) {
          return await this.prismaInvoiceRepository.score_sistema.createMany({
            data: ScoreSystemsMapper.toPersistence(ems) 
       });
      }
        return existingCard;
      }
      async update(scoreid: number, scoreSystems:ScoreSystemsDomain ): Promise<any> {

        const jobPersistence = ScoreSystemsMapper.toPersistence(scoreSystems);
      
       const result = await this.prisma.score_sistema.update({
          where: {
            id: scoreid,
          },
          data: jobPersistence,
        });
        return result;
      }   
    
       async findScoreTotal() {  
        const total = await 
        this.prismaInvoiceRepository.$queryRaw`SELECT dataemissao, total  
         FROM score_sistema where cast(total as numeric) > 0
         order by cast(total as numeric) DESC limit 10 ; `
          return total         

        } 
        
        async findHighScore() {  
          const total = await 
          this.prismaInvoiceRepository.$queryRaw`SELECT id, cartao, nrcontacartao, mci, status, total,
          dataemissao, status, tipoarquivo, atividades, municipiosbi, municipios, regioesaeroportos,
          regioesportos, regioesrodoviarias, regioesfavelas, regioescorreios             
           FROM score_sistema
           where cast(total as numeric) > 0
           and parametrizado = 'S'
           order by  cast(total as numeric) DESC limit 10; `
            return total         
  
          } 

          async findSearchCard(id:string) {  
            const total = await 
            this.prismaInvoiceRepository.$queryRaw`SELECT id, cartao, nrcontacartao, mci, status, total,
            dataemissao, status, tipoarquivo, atividades, municipiosbi, municipios, regioesaeroportos,
            regioesportos, regioesrodoviarias, regioesfavelas, regioescorreios             
             FROM score_sistema
             order by  cast(total as numeric) DESC limit 10; `
              return total         
    
            } 

            findFilesBySearch(relations: string,type:string) {
              let queryOr: any[] = [
                {
                  dataemissao: {
                    contains: relations,
                    mode: "insensitive",
                  },
                },
                {
                  cartao: {
                    contains: relations,
                    mode: "insensitive",
                  },
                },
                {
                  nrcontacartao: {
                    contains: relations,
                    mode: "insensitive",
                  },
                }, 
                  
              ];
                      
            return this.prisma.score_sistema.findMany({              
             
            //  skip:0,
              where: {
                OR: queryOr,
            //    parametrizado: type,
              },
                orderBy: [
                  {
                   total: 'desc',
                  },
                  {
                    dataemissao : 'desc',
                  }
               ],
              });
            } 
            //aqui auto
            
            findFilesBy(relations: string) {
             
              let queryOr: any[] = [
                {
                  dataemissao: {
                    contains: relations,
                    mode: "insensitive",
                  },
                },
                {
                  cartao: {
                    contains: relations,
                    mode: "insensitive",
                  },
                },
                {
                  nrcontacartao: {
                    contains: relations,
                    mode: "insensitive",
                  },
                }, 
                  
              ];
                      
            return this.prisma.score_sistema.findMany({              
              where: {
                OR: queryOr,              
              },

                orderBy: [
                  {
                    total: 'desc',
                  },
                  {
                    dataemissao: 'desc',
                  }
               ],
              });
            } 

          ///aqui Geo
         
          async findHighScoreUser() {  
            const total = await 
            this.prismaInvoiceRepository.$queryRaw`SELECT id, cartao, nrcontacartao, mci, status, total,
            dataemissao, status, tipoarquivo, atividades, municipiosbi, municipios, regioesaeroportos,
            regioesportos, regioesrodoviarias, regioesfavelas, regioescorreios             
             FROM score_sistema
             where cast(total as numeric) > 0
             and parametrizado = 'U'
             order by  dataemissao DESC ; `
              return total    
          }       

            async findHighScoreAuto() {  
              const total = await 
              this.prismaInvoiceRepository.$queryRaw`SELECT id, cartao, nrcontacartao, mci, status, total,
              dataemissao, status, tipoarquivo, atividades, municipiosbi, municipios, regioesaeroportos,
              regioesportos, regioesrodoviarias, regioesfavelas, regioescorreios, parametrizado             
               FROM score_sistema
               where cast(total as numeric) > 0
               order by  cast(nrcontacartao as numeric); `
                return total         
      
              }      
          async findGetCreateScore() {  
            const total = await 
            this.prismaInvoiceRepository.$queryRaw`SELECT id, cartao            
             FROM score_sistema where cast(total as numeric) > 50 limit 20; `
              return total         
    
            }           

            async findGetUpdateScore(id:number) {  
              return this.prisma.score_sistema.findMany({
                where: {
                  id: id 
                }, });
              }  

              async findGetLocalization() {  
                const total = await 
                this.prismaInvoiceRepository.$queryRaw`SELECT cep, bairro, municipio,estado,nome,google            
                 FROM public."REGIOESFAVELAS" limit 50`
                  return total            
                }
                
                async findUser(id:string) {  
                  return this.prisma.user.findMany({
                    where: {
                      name: id 
                    }, });
                  }  

                  async findUf() {  
                    let end = new Date();
                    let ini = new Date();
                    ini.setDate(ini.getDate() -1)  
                    
                    let dateini = new Date(format(ini,"yyyy-MM-dd"))
                    let datefin = new Date(format(end,"yyyy-MM-dd"))    
                    /*
                    const total = await 
                    this.prismaInvoiceRepository.$queryRaw`select distinct(uf) from score_sistema
                    WHERE dtprocessamento >= ${dateini}
                      AND dtprocessamento < ${datefin}
                      order by uf; `*/

                    const total = await
                    this.prismaInvoiceRepository.$queryRaw`select distinct(uf) from score_sistema order by uf; `

                      return total         
            
                    }   
                    
                    async findCities() {
                    
                    let end = new Date();
                    let ini = new Date();
                    ini.setDate(ini.getDate()-1)  
                    
                    let dateini = new Date(format(ini,"yyyy-MM-dd"))
                    let datefin = new Date(format(end,"yyyy-MM-dd"))   

                      /*const total = await 
                      this.prismaInvoiceRepository.$queryRaw`select distinct(cidadeatual) from score_sistema
                      WHERE dtprocessamento >= ${dateini}
                      AND dtprocessamento < ${datefin}
                      order by cidadeatual;`*/
                      const total = await 
                      this.prismaInvoiceRepository.$queryRaw`select distinct(cidadeatual) from score_sistema order by cidadeatual;`


                      return total     
                      }   

                     
          
                      async findCitiesByStates(uf:string) {  

                        let end = new Date();
                        let ini = new Date();
                        ini.setDate(ini.getDate() -1)  
                        
                        let dateini = new Date(format(ini,"yyyy-MM-dd"))
                        let datefin = new Date(format(end,"yyyy-MM-dd"))  

                        /*const total = await 
                        this.prismaInvoiceRepository.$queryRaw`select distinct(cidadeatual) from score_sistema
                         WHERE dtprocessamento >= ${dateini}
                      AND dtprocessamento < ${datefin}
                        AND uf = ${uf}
                        order by cidadeatual;`*/

                      const total = await 
                        this.prismaInvoiceRepository.$queryRaw`select distinct(cidadeatual) from score_sistema
                         WHERE  uf = ${uf}
                        order by cidadeatual;`
                          return total     
                        }
                        
                        async findDistrictByCities(city:string) { 
                          let end = new Date();
                          let ini = new Date();
                          ini.setDate(ini.getDate() -1)  
                          
                          let dateini = new Date(format(ini,"yyyy-MM-dd"))
                          let datefin = new Date(format(end,"yyyy-MM-dd"))   
                               
                          /*const total = await 
                          this.prismaInvoiceRepository.$queryRaw`select bairro from score_sistema
                          WHERE dtprocessamento >= ${dateini}
                          AND dtprocessamento < ${datefin}
                          AND RTRIM(cidadeatual) = ${city}`*/


                          const total = await 
                          this.prismaInvoiceRepository.$queryRaw`select bairro from score_sistema
                          AND RTRIM(cidadeatual) = ${city}`
                            return total     
                          }   
          
                      async findbyNumbers(idadeIni, idadeFim:string) {  
                  
                        const total = await 
                       this.prismaInvoiceRepository.$queryRaw`select * from score_sistema
                       WHERE idade >= ${Number(idadeIni)}
                       order by idade desc`
                       return total     
                       }     

                      findpagination(relations: any,type:string,page:number) {
                        console.log(relations)
                        console.log(type)
                        console.log(page)

                        let relationObject;
                        let skipPage = Math.abs(page - 2);
                        console.log(skipPage)
                        skipPage = skipPage * 20;
                        console.log(skipPage)
                        let initialPage = 10;                   
                  
                        relationObject = JSON.parse(relations);
    
                        
    
                        let dataemissaoIni = new Date(relationObject.where.dataemissao);
                        let data = new Date(relationObject.where.dataemissao)
                        let dataemissaoFin:Date = new Date(data.setDate(data.getDate()+20));
                        console.log(dataemissaoIni)
                        console.log(dataemissaoFin)
                      
                        let queryOr: any[] = [
                          {
                            dtprocessamento: {
                              gte: dataemissaoIni.toISOString(),
                              lte: dataemissaoFin.toISOString(),              
                          },                  
                          },                      
                        ];                  
    
                       if(relationObject.where["uf"]!=0){
                        queryOr = [
                          ...queryOr,
                          {
                            uf: relationObject.where["uf"]
                          },
                        ];
                      } 
                      if(relationObject.where["cartao"]!=0){
                        queryOr = [
                          ...queryOr,
                          {
                            cartao: relationObject.where["cartao"]
                          },
                        ];
                      } 

                       if(relationObject.where["cidadeatual"]!=0){
                        queryOr = [
                          ...queryOr,
                          {
                            cidadeatual: relationObject.where["cidadeatual"]
                          },
                        ];
                      } 
                      
                      if(relationObject.where["status"]!=0){
                        queryOr = [
                          ...queryOr,
                          {
                            status: relationObject.where["status"]
                          },
                        ];
                      } 
    
                      if(relationObject.where["canal_solicitacao"]!=0){
                        queryOr = [
                          ...queryOr,
                          {
                            canal_solicitacao: relationObject.where["canal_solicitacao"]
                          },
                        ];
                      }        
    
    
                      if(relationObject.where["entrega"]!=0){
                        queryOr = [
                          ...queryOr,
                          {
                            entrega: relationObject.where["entrega"]
                          },
                        ];
                      } 
    
                      if(relationObject.where["canal_entrada"]!=0){
                        queryOr = [
                          ...queryOr,
                          {
                            canal_entrada: relationObject.where["canal_entrada"]
                          },
                        ];
                      } 
    
    
                      if(relationObject.where["descricao_modalidade"]!=0){
                        queryOr = [
                          ...queryOr,
                          {
                            descricao_modalidade: relationObject.where["descricao_modalidade"]
                          },
                        ];
                      } 
    
                      if(relationObject.where["idade"]!=0){
                        let range = []
                        if(relationObject.where["idade"] == 20){
                        range = [20,21,22,23,24,25,26,27,28,29];
                        }
                        if(relationObject.where["idade"] == 30){
                          range = [30,31,32,33,34,35,36,37,38,39];
                        }
                        if(relationObject.where["idade"] == 40){
                          range = [40,41,42,43,44,45,46,47,48,49];
    
                        }if(relationObject.where["idade"] == 50){
                          range = [50,51,52,53,54,55,56,57,58,59];
    
                        }if(relationObject.where["idade"] == 60){
                          range = [60,61,62,63,64,65,66,67,68,69];
    
                        }if(relationObject.where["idade"] == 70){
                          range = [70,71,72,73,74,75,76,77,78,79];
    
                        }if(relationObject.where["idade"] == 80){
                          range = [80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99];
                        }
                          queryOr = [
                          ...queryOr,
                          {                                            
                            idade: {in:range}
                          },
                        ];
                      } 

                      if(relationObject.where["limiteconta"]!=0){
                        let strnumero:Number = relationObject.where["limiteconta"]
                        let ltenumber:Number;
                       
                        if(strnumero==1){
                          ltenumber= 5000
                        }
                        if(strnumero==5000){
                          ltenumber= 10000
                        }
                        if(strnumero==10000){
                          ltenumber= 30000
                        }
                        if(strnumero==30000){
                          ltenumber= 50000
                        }
                        if(strnumero==50000){
                          ltenumber= 70000
                        }
                        if(strnumero==70000){
                          ltenumber=100000
                        }
                        if(strnumero==100000){
                          ltenumber=1000000
                        }
                        queryOr = [
                          ...queryOr,
                          {                                            
                            limiteconta: {
                              gte: Number(strnumero),
                              lte: Number(ltenumber)
                            }
                          },
                        ];                                         
                       }                      
                     
                     
                      if(relationObject.where["motivopedido"]!=0){
                        queryOr = [
                          ...queryOr,
                          {
                            motivopedido: relationObject.where["motivopedido"]
                          },
                        ];
                      } 

                      if(relationObject.where["tipoarquivo"]!=0){
                        queryOr = [
                          ...queryOr,
                          {
                            tipoarquivo: relationObject.where["tipoarquivo"]
                          },
                        ];
                      } 

                 
                      const result = this.prisma.score_sistema.findMany({              
                        take:initialPage, 
                        skip:skipPage,                  
    
                          where: {
                          
                          AND: queryOr,
                          
                                                  
                        },      
                          orderBy: [
                            {
                               total: 'desc',			       
                            },                       
                         ],                  
                        }
                      );
                   
                        return result                  
                      }                 

                
                    findpaginationByDate(page:number) {

                    let end = new Date();
                    let ini = new Date();
                    ini.setDate(ini.getDate()-1) 
                    console.log(end)
                    console.log(ini)
                    
                    let dateini = new Date(format(ini,"yyyy-MM-dd"))
                    let datefin = new Date(format(end,"yyyy-MM-dd"))
                    let skipPage = page - 1;
                    skipPage = skipPage * 10;
                    let initialPage = 10;

                    let queryOr: any[] = [
                      {
                        dtprocessamento: {
                          gte: new Date(dateini).toISOString(),
                          lte: new Date(datefin).toISOString(), 
                                  },
                      },                    
                      ];
                            

                  queryOr = [
                        ...queryOr,
                        {
                          status:{in:["Alerta IA","Processado para Analise"]},
                        },
                      ];

		      const result =this.prisma.score_sistema.findMany({              
                    take:1000, 
                    skip:1000,
                    
                    where: {
                      AND: queryOr,  
                     
                    },      
                    orderBy: [     
                    {
                      total: 'desc',                                           
                    },
                                         
                   ],            
                    }
                    
                  );
                  
                    return result                  
                  }     

                  async findCard(cartao:string) {               
                    return this.prisma.score_sistema.findMany({   
                        where: {cartao: cartao}})  
                  }
                             
    }



    
    
 
    
