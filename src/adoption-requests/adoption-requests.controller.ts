import { Controller, Get, Post, Body, Patch, Param, Delete, ParseUUIDPipe } from '@nestjs/common';
import { AdoptionRequestsService }  from './adoption-requests.service';
import { CreateAdoptionRequestDto } from './dto/create-adoption-request.dto';
import { UpdateAdoptionRequestDto } from './dto/update-adoption-request.dto';

import { ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';


@ApiTags('adoption-requests')
@Controller('adoption-requests')
export class AdoptionRequestsController {
  constructor(private readonly adoptionRequestsService: AdoptionRequestsService) {}


  @ApiOperation({
    summary: 'Crear solicitud de adopción',
    description: `Crea una nueva solicitud de adopción para un animal.

**Reglas de negocio:**
- El animal debe estar en estado 'disponible'.
- Un usuario no puede tener dos solicitudes pendientes para el mismo animal.
- Al crear la solicitud, el animal pasa automáticamente a estado 'reservado'.`,
  })
  @ApiResponse({ status: 201, description: 'Solicitud creada exitosamente' })
  @ApiResponse({ status: 400, description: 'Datos inválidos en el body' })
  @ApiResponse({ status: 404, description: 'Animal o usuario no encontrado' })
  @ApiResponse({ status: 409, description: 'Solicitud duplicada o animal no disponible' })
  @Post()
  create(@Body() dto: CreateAdoptionRequestDto) {
    return this.adoptionRequestsService.create(dto);
  }


  @ApiOperation({
    summary: 'Listar todas las solicitudes de adopción',
    description: 'Retorna todas las solicitudes con sus relaciones (animal y usuario) cargadas.',
  })
  @ApiResponse({ status: 200, description: 'Lista de solicitudes' })
  @Get()
  findAll() {
    return this.adoptionRequestsService.findAll();
  }


  @ApiOperation({ summary: 'Obtener una solicitud por UUID' })
  @ApiParam({
    name: 'id',
    description: 'UUID de la solicitud de adopción',
    example: '0e847a77-a635-4a9c-8732-9497979d4fe4',
  })
  @ApiResponse({ status: 200, description: 'Solicitud encontrada' })
  @ApiResponse({ status: 400, description: 'El UUID no tiene un formato válido' })
  @ApiResponse({ status: 404, description: 'Solicitud no encontrada' })
  @Get(':id')
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.adoptionRequestsService.findOne(id);
  }


  @ApiOperation({
    summary: 'Aprobar o rechazar una solicitud',
    description: `Cambia el estado de una solicitud de adopción.

**Efectos según el nuevo estado:**
- **'aprobada'**: el animal pasa a estado 'adoptado' y las demás solicitudes pendientes para ese animal se rechazan automáticamente.
- **'rechazada'**: el animal vuelve a estado 'disponible' (si no hay otras solicitudes pendientes).
- Solo se pueden modificar solicitudes en estado 'pendiente'.`,
  })
  @ApiParam({
    name: 'id',
    description: 'UUID de la solicitud a modificar',
    example: '0e847a77-a635-4a9c-8732-9497979d4fe4',
  })
  @ApiResponse({ status: 200, description: 'Estado actualizado correctamente' })
  @ApiResponse({ status: 400, description: 'Estado inválido o transición no permitida' })
  @ApiResponse({ status: 404, description: 'Solicitud no encontrada' })
  @ApiResponse({ status: 409, description: 'La solicitud ya fue aprobada o rechazada previamente' })
  @Patch(':id/status')
  updateStatus(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateAdoptionRequestDto,
  ) {
    return this.adoptionRequestsService.updateStatus(id, dto);
  }


  @ApiOperation({
    summary: 'Eliminar una solicitud de adopción',
    description: `Elimina permanentemente una solicitud del sistema.

**Nota:** Si la solicitud estaba en estado 'pendiente' y el animal estaba 'reservado' por esta solicitud, considera revisar el estado del animal manualmente.`,
  })
  @ApiParam({
    name: 'id',
    description: 'UUID de la solicitud a eliminar',
    example: '0e847a77-a635-4a9c-8732-9497979d4fe4',
  })
  @ApiResponse({ status: 200, description: 'Solicitud eliminada correctamente' })
  @ApiResponse({ status: 400, description: 'El UUID no tiene un formato válido' })
  @ApiResponse({ status: 404, description: 'Solicitud no encontrada' })
  @Delete(':id')
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.adoptionRequestsService.remove(id);
  }
}