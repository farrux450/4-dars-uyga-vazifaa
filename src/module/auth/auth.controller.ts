import { Controller, Post, Body, HttpCode } from '@nestjs/common';
import { AuthService } from './auth.service';
import { loginDto, registerDto, verifyDto } from './dto/create-auth.dto';
import { ApiBadRequestResponse, ApiBody, ApiCreatedResponse, ApiOkResponse, ApiTags, ApiUnauthorizedResponse } from '@nestjs/swagger';

@ApiTags('cats')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) { }

  @ApiBody({ type: registerDto })
  @ApiBadRequestResponse({ description: "user already exists" })
  @ApiCreatedResponse({ description: "Registered please check your email." })
  @HttpCode(201)
  @Post("register")
  register(@Body() registerDto: registerDto) {
    return this.authService.register(registerDto);
  }

  @ApiBody({ type: verifyDto })
  @ApiBadRequestResponse({ description: "user not found" })
  @ApiUnauthorizedResponse({ description: "otp time expired" })
  @ApiUnauthorizedResponse({ description: "wrong otp" })
  @ApiOkResponse({ description: "Verified" })
  @HttpCode(200)
  @Post("verify")
  verifyDto(@Body() verifyDto: verifyDto) {
    return this.authService.verify(verifyDto);
  }

  @ApiBody({ type: loginDto })
  @ApiBadRequestResponse({ description: "user not found" })
  @ApiUnauthorizedResponse({ description: "Wrong password or unaccessebted user" })
    @ApiOkResponse({ description: "Verified" })

  @HttpCode(200)
  @Post("login")
  login(@Body() loginDto: loginDto) {
    return this.authService.login(loginDto);
  }
}