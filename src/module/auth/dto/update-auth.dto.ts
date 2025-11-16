import { PartialType } from '@nestjs/mapped-types';
import { registerDto } from './create-auth.dto';

export class UpdateAuthDto extends PartialType(registerDto) {}
