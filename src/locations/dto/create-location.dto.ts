import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';

export class CreateLocationDto {
  @ApiProperty({
    example: 'Refugio Patitas Felices',
    description: 'Nombre del refugio o punto de adopción',
  })
  @IsString()
  name: string;

  @ApiProperty({
    example: 'Medellín',
    description: 'Ciudad donde se ubica el refugio',
  })
  @IsString()
  city: string;

  @ApiProperty({
    example: 'Calle 10 #43-25',
    description: 'Dirección física del refugio',
  })
  @IsString()
  address: string;

  @ApiPropertyOptional({
    example: '3041111111',
    description: 'Número de teléfono de contacto del refugio',
  })
  @IsOptional()
  @IsString()
  phone?: string;
}