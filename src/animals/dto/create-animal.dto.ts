import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsEmail, IsIn, IsInt,
  IsOptional, IsString,
  IsUUID, Min, MinLength,
} from 'class-validator';

export class CreateAnimalDto {
  @ApiProperty({ example: 'Luna', description: 'Nombre del animal' })
  @IsString()
  nombre: string;

  @ApiProperty({
    example: 'perro',
    description: 'Especie del animal (perro, gato, otro, etc.)',
  })
  @IsString()
  especie: string;

  @ApiProperty({
    example: 18,
    description: 'Edad estimada en meses',
    minimum: 0,
  })
  @IsInt()
  @Min(0)
  edad: number;

  @ApiProperty({
    example: 'Labrador dorada, muy activa y cariñosa',
    description: 'Descripción del animal (mínimo 10 caracteres)',
    minLength: 10,
  })
  @IsString()
  @MinLength(10)
  descripcion: string;

  @ApiPropertyOptional({
    example: 'disponible',
    enum: ['disponible', 'adoptado'],
    default: 'disponible',
    description: 'Estado actual del animal',
  })
  @IsOptional()
  @IsIn(['disponible', 'adoptado'])
  estado?: string;

  @ApiPropertyOptional({
    example: 'https://ejemplo.com/luna.jpg',
    description: 'URL de la imagen del animal',
  })
  @IsOptional()
  @IsString()
  imagen?: string;

  @ApiProperty({
    example: 'contacto@refugio.com',
    description: 'Email de contacto del refugio o cuidador',
  })
  @IsEmail()
  contacto: string;

  @ApiPropertyOptional({
    example: 'd55c0f89-e675-45c4-a709-333ad1534f8c',
    description: 'UUID de la ubicación donde está el animal',
  })
  @IsOptional()
  @IsUUID()
  locationId?: string;

  @ApiPropertyOptional({
    example: '8ecf0732-df6a-47c2-a3e6-b31068249b09',
    description: 'UUID del usuario que registra al animal',
  })
  @IsOptional()
  @IsUUID()
  registeredById?: string;
}