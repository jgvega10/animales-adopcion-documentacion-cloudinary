import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEmail, IsOptional, IsString } from 'class-validator';

export class CreateUserDto {
  @ApiProperty({
    example: 'Carlos Pérez',
    description: 'Nombre completo del usuario',
  })
  @IsString()
  name: string;

  @ApiProperty({
    example: 'carlos@demo.com',
    description: 'Email único del usuario (no puede repetirse)',
  })
  @IsEmail()
  email: string;

  @ApiPropertyOptional({
    example: '3101111111',
    description: 'Número de teléfono de contacto',
  })
  @IsOptional()
  @IsString()
  phone?: string;
}