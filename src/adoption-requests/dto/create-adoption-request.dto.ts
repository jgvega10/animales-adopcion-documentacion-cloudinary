import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, IsUUID, MaxLength } from 'class-validator';

export class CreateAdoptionRequestDto {
  @ApiProperty({
    example: '8ecf0732-df6a-47c2-a3e6-b31068249b09',
    description: 'UUID del usuario solicitante',
  })
  @IsUUID()
  userId: string;

  @ApiProperty({
    example: '0e847a77-a635-4a9c-8732-9497979d4fe4',
    description: 'UUID del animal a adoptar (debe estar en estado "disponible")',
  })
  @IsUUID()
  animalId: string;

  @ApiPropertyOptional({
    example: 'Tengo patio grande y experiencia con perros',
    description: 'Mensaje opcional explicando por qué quieres adoptar',
    maxLength: 500,
  })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  message?: string;
}