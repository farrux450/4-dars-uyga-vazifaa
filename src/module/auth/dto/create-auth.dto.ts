import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsInt, IsString, Length, Max, Min } from "class-validator";

export class registerDto {
    @ApiProperty({ example: "farrux" })
    @IsString()
    @Length(3, 50)
    username: string;

    @ApiProperty({ example: "farrux@gmail.com" })
    @IsEmail()
    @Length(10, 200)
    email: string;

    @ApiProperty({ example: "farrux478" })
    @IsString()
    @Length(8, 200)
    password: string;
}

export class loginDto {
    @ApiProperty({ example: "farrux@gmail.com" })
    @IsEmail()
    @Length(10, 200)
    email: string;

    @ApiProperty({ example: "farrux478" })
    @IsString()
    @Length(8, 200)
    password: string;
}

export class verifyDto {
    @ApiProperty({ example: "farrux@gmail.com" })
    @IsEmail()
    @Length(10, 200)
    email: string;

    @ApiProperty({ example: 826378, minimum: 100000, maximum: 999999 })
    @IsInt()
    @Min(100000)
    @Max(999999)
    otp: number;
}
