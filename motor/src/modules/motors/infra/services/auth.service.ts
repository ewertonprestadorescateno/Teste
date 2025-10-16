import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { LogginUseCase } from '../../application/usecase/loggin.usecase';
import { LogginRepository } from "../../infra/repository/loggin.repository";
@Injectable()
export class AuthService {
  constructor(private jwtService: JwtService, private logginUseCase:LogginUseCase,
              private LogginRepository:LogginRepository
  ) {}

  // Validate user credentials (mock example)
  async validateUser(email: string, password: string) {

     const user = await this.LogginRepository.findUser(email, password);
    if (Array.isArray(user) && user.length > 0) {
      return user

    }else{
      throw new UnauthorizedException('Invalid credentials');
    }
    //
  }



  // Generate JWT token
  async login(user: any) {
    const payload = { username: user.username, sub: user.userId };
    return {
      accessToken: this.jwtService.sign(payload),
      
    };
  }
}
