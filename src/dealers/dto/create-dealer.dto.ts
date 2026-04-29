import { IsEmail, IsNotEmpty } from 'class-validator';

export class CreateDealerDto {
  @IsNotEmpty()
  name?: string;

  @IsNotEmpty()
  city?: string;

  @IsNotEmpty()
  state?: string;

  @IsNotEmpty()
  phone?: string;

  @IsEmail()
  email?: string;
}