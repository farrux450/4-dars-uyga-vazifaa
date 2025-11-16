import { BadRequestException, Injectable, UnauthorizedException } from '@nestjs/common';
import { registerDto, verifyDto, loginDto } from './dto/create-auth.dto';
import { InjectModel } from '@nestjs/sequelize';
import { Auth } from './entities/auth.entity';
import * as bcrypt from "bcrypt"
import * as nodemailer from "nodemailer"
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  private transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: "farruxzznn@gmail.com",
      pass: process.env.APP_KEY
    }
  })

  constructor(
    @InjectModel(Auth) private authModel: typeof Auth,
    private jwtService: JwtService
  ) { }
  async register(registerDto: registerDto): Promise<{ message: string }> {
    const { username, email, password } = registerDto

    const user = await this.authModel.findOne({ where: { email } })

    if (user) throw new BadRequestException("User already exists")

    const hashPassword = await bcrypt.hash(password, 12)

    const randomNumber = +Array.from({ length: 6 }, () => Math.floor(Math.random() * 10)).join("")

    console.log(randomNumber);

    const otpTime = Date.now() + 120000


    await this.authModel.create({
      username,
      email, password: hashPassword, isVerified: false, otp: randomNumber, otpTime
    })

    await this.transporter.sendMail({
      from: "farruxzznn@gmail.com",
      to: email,
      subject: "Lesson",
      text: "LACOSTE",
      html: `<b>${randomNumber}</b>`
    })

    return { message: "Registered please check your email." }
  }

  async verify(verifyDto: verifyDto): Promise<{ message: string }> {
    const { email, otp } = verifyDto

    const user = await this.authModel.findOne({ where: { email } })

    if (user) throw new BadRequestException("User not found")

    return { message: "Registered please check your email." }
  }

  async login(loginDto: loginDto): Promise<{ message: string } | {access_token: string}> {
    const {email, password } = loginDto

    const user = await this.authModel.findOne({ where: { email } })

    if (!user) throw new BadRequestException("User not found")
      
      
    const isMatch = await bcrypt.compare(password, user.password);

    if (isMatch && user.dataValues.isVerified) {
      const payload = { sub: user.dataValues.id, role: user.dataValues.role}
        return {
      access_token: await this.jwtService.signAsync(payload),
    };
    }else{
      throw new UnauthorizedException("Wrong password or unaccessebted user")
    }
  }
}
