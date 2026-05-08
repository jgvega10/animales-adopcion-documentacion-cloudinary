import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsIn, IsInt, IsOptional, IsString, Min } from 'class-validator';

export class QueryAnimalsDto {
  @ApiPropertyOptional({ example: 1, description: 'Página (default: 1)', minimum: 1 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page?: number;

  @ApiPropertyOptional({ example: 10, description: 'Resultados por página (default: 10)', minimum: 1 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  limit?: number;

  @ApiPropertyOptional({ example: 'perro', description: 'Filtrar por especie' })
  @IsOptional()
  @IsString()
  especie?: string;

  @ApiPropertyOptional({
    example: 'disponible',
    enum: ['disponible', 'adoptado'],
    description: 'Filtrar por estado',
  })
  @IsOptional()
  @IsIn(['disponible', 'adoptado'])
  estado?: string;
}