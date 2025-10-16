import {
  Controller,  
  Get,  
  Res,  
} from "@nestjs/common";
import { CreateCSVIncludeUseCase} from '../../application/usecases/include/create.include.submission.plan.usecase';


import { Response } from "express";
import { Workbook } from "exceljs";


@Controller('createplansub')
export class IncludePlanController {
  constructor(

    private readonly includePlanUseCase:CreateCSVIncludeUseCase,
    

  ) {} 


  @Get("teste")
  teste( ) {
  return  this.includePlanUseCase.getIncludeDatabase("2024/12/09")
  }

  
  @Get("create/includes/plan")
  includePlan(    
    @Res() res: Response,

  ) {

    try {
      
      this.includePlanUseCase.getIncludeDatabase("2024/12/09")


    } catch (error) {
      
     }
  
  } 
  
}
