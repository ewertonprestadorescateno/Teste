import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { LogginUseCase } from '../../application/usecase/loggin.usecase';
import * as bcrypt from 'bcrypt';
import { LogginRepository } from '../repository/loggin.repository';

@Injectable()
export class AuthService {
  constructor(private jwtService: JwtService, private logginUseCase:LogginUseCase,
              private ogginRepository:LogginRepository
  ) {}

  // Validate user credentials (mock example)
  async validateUser(username: string, password: string) {

    const user = await this.findUserByUsername(username); // Replace with actual DB call
 
    if (user && (await bcrypt.compare(password, user.password))) {
      const { password, ...result } = user;

      const userLoggedIn = await this.logginUseCase.getUser(username) 


      await this.logginUseCase.createLoggin(userLoggedIn)

      return result;

    }
    throw new UnauthorizedException('Invalid credentials');
  }

  // Mock function to simulate a user fetch
  private async findUserByUsername(username: string) {
    
    let validadeUser = await this.logginUseCase.getUser(username)
   
    
    if(validadeUser.toString().length < 2){

      return null
    }

    const mockUser = {
      username: validadeUser[0]["name"],
      password: await bcrypt.hash(validadeUser[0]["pass"], 10),
      email: validadeUser[0]["email"] // Mock hashed password
    };   
     
      return username === mockUser.username ? mockUser : null

  }

  // Generate JWT token
  async login(user: any) {
    const payload = { username: user.username, sub: user.userId };
    return {
      accessToken: this.jwtService.sign(payload),
      
    };
  }
}
