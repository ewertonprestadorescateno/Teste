import { Controller, Post, Body, UseGuards, Request, Put, Param } from '@nestjs/common';
import { AuthService } from '../services/auth.service';
import { JwtAuthGuard } from '../validation/jwt-auth.guard';
import { LogginUseCase } from '../../application/usecase/loggin.usecase';


@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService, private logginUseCase:LogginUseCase ) {}

  @Post('login')
  async login(@Body() body: { username: string; password: string }) {

   // console.log("User : " + body.username)
   // console.log("Pws : " + body.password)

    const user = await this.authService.validateUser(body.username, body.password);
    return this.authService.login(user);
  }

  @UseGuards(JwtAuthGuard)
  @Post('profile')
  getProfile(@Request() req) {

    return req.user;
  }

  @Put("/:id")
  async UpdateScoreSystems(   
    @Param("id") id: number,
    @Body() dto: string) { 

        return this.logginUseCase.createLoggin(dto);       
      } 

}
