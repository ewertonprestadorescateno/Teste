import {
    Body,
    Controller,  
    Get,
    Param,    
    Put,
    Query,       
  } from "@nestjs/common";
import { ScoreSystemsUseCase } from '../../application/usecase/score.systems.usecase';


    
  @Controller('scoresystems')
  export class ScoreSystemsController {
    constructor(    
      private readonly scoreSystemsUseCase:ScoreSystemsUseCase, 
    ) {}   
   


    @Get("chargescore")
    chargeScore(@Query("file") file: any,)
    {   
     
    this.scoreSystemsUseCase.chargeScore(file);  

         
   } 




    @Put("/:id")
    async UpdateScoreSystems(   
      @Param("id") id: number,
      @Body() dto: string) {        

    console.log("ID  : "  + id)
    console.log("dto  : "  + JSON.stringify(dto))
      return this.scoreSystemsUseCase.UpdateScore(id,dto);       
    } 

    @Put("teste/:id")
    async createScoreSystems(   
      @Param("id") id: string,
      @Body() dto: string) {       
       
 //       return this.scoreSystemsUseCase.CreateScore(id,dto);       
    } 

    @Get("charge")
     chargeScoreSystems(@Query("file") file: any,)
     {   
      
     if(file == "include"){
   //   this.scoreSystemsUseCase.include(file);
     } 
     if(file == "includedb"){        
   //  this.scoreSystemsUseCase.include(file);       
     } 
          
    } 

    @Get('totalscore')
    FindTotal() {
    return this.scoreSystemsUseCase.getScoreTotal();
    }

    @Get('highscore')
    FindHigh() {
    return this.scoreSystemsUseCase.getHighScore();
    } 

    @Get("systems")
    FindSearchCard(@Query("name") name: string) {
        if(name==null){
        name = "123456789"
      }
      return this.scoreSystemsUseCase.getSearchCard(name,"S");   
    }    

    

   @Get("usersearch")
    FindSearchUser(@Query("name") name: string) {

      if(name==null){
        name = "123456789"
      }
      return this.scoreSystemsUseCase.getSearchCard(name,"U");   
    } 

   
    @Get("pagination")
    FindPagination(@Query("name") relations: any, @Query("page") page: number,@Query("type") type: string) {     
    
      const ret = this.scoreSystemsUseCase.getPagination(relations,type,page);     
     
      return ret;
    } 

    @Get("paginationby")
    FindPaginationBy(@Query("name") name: string, @Query("page") page: number,@Query("type") type: string) {
     
     return this.scoreSystemsUseCase.getPaginationByNumber(name,type,page);     
    } 
    

    @Put("user/:id")
    async user(   
      @Param("id") id: string,
      @Body() dto: string) {           
    }       

    @Get('highscoreuser')
    FindHighUser() {
    return this.scoreSystemsUseCase.getHighScoreUser();
    } 

    @Get('highscoreauto')
    FindHighAuto() {
    return this.scoreSystemsUseCase.getHighScoreAuto();
    } 

    @Get('creategetscore')
    Findcreate() {
    return this.scoreSystemsUseCase.getCreateScore();
    }

    @Get('updategetscore/:id')
    FindGetUpdate(@Param("id") id: string,
    ) { 
     let idToNumber:number =  parseInt(id)
    return this.scoreSystemsUseCase.getUpdateScore(idToNumber);
    } 
    
    @Get("autorize")
    getAutorize(@Query("name") name: any, @Query("page") pws: any) {   

    //  return "testes"
      return this.scoreSystemsUseCase.getUser(name,pws);   
    }  
   

    @Get("uf")
    getUf() {   
      return this.scoreSystemsUseCase.getUf();   
    } 

    @Get("cities")
    getCities() {   
      return this.scoreSystemsUseCase.getCities();   
    } 

    @Get("statecity")
    getStateCity(@Query("name") state: any) {
      return this.scoreSystemsUseCase.getCitiesByStates(state);   
    } 

    @Get("districts")
    getDistrictsBy(@Query("name") city: any) {   

      return this.scoreSystemsUseCase.getDistricts(city);   
    } 
  }
  