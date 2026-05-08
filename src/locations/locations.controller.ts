import { Body, Controller, Delete, Get, Param, ParseUUIDPipe, Patch, Post } from "@nestjs/common";
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from "@nestjs/swagger";
import { CreateLocationDto } from "./dto/create-location.dto";
import { LocationsService } from "./locations.service";
import { UpdateLocationDto } from "./dto/update-location.dto";

@ApiTags('Locations')
@Controller('locations')
export class LocationsController {
  constructor(private readonly locationsService: LocationsService) {}

  @Post()
  @ApiOperation({
    summary: 'Registrar una nueva ubicación',
    description: 'Crea un refugio o punto de adopción donde se alojan animales disponibles.',
  })
  @ApiResponse({ status: 201, description: 'Ubicación creada exitosamente' })
  @ApiResponse({ status: 400, description: 'Datos inválidos en el body' })
  create(@Body() dto: CreateLocationDto) {
    return this.locationsService.create(dto);
  }

  @Get()
  @ApiOperation({
    summary: 'Listar todas las ubicaciones',
    description: 'Devuelve todos los refugios y puntos de adopción registrados en el sistema.',
  })
  @ApiResponse({ status: 200, description: 'Lista de ubicaciones obtenida correctamente' })
  findAll() {
    return this.locationsService.findAll();
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Obtener una ubicación por UUID',
    description: 'Retorna la información completa de un refugio o punto de adopción específico.',
  })
  @ApiParam({
    name: 'id',
    description: 'UUID de la ubicación',
    example: 'd55c0f89-e675-45c4-a709-333ad1534f8c',
  })
  @ApiResponse({ status: 200, description: 'Ubicación encontrada' })
  @ApiResponse({ status: 400, description: 'El UUID proporcionado no tiene un formato válido' })
  @ApiResponse({ status: 404, description: 'Ubicación no encontrada' })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.locationsService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({
    summary: 'Actualizar una ubicación',
    description: 'Modifica los datos de un refugio existente. Solo se actualizan los campos enviados en el body.',
  })
  @ApiParam({
    name: 'id',
    description: 'UUID de la ubicación a actualizar',
    example: 'd55c0f89-e675-45c4-a709-333ad1534f8c',
  })
  @ApiResponse({ status: 200, description: 'Ubicación actualizada correctamente' })
  @ApiResponse({ status: 400, description: 'Datos inválidos o UUID con formato incorrecto' })
  @ApiResponse({ status: 404, description: 'Ubicación no encontrada' })
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateLocationDto,
  ) {
    return this.locationsService.update(id, dto);
  }

  @Delete(':id')
  @ApiOperation({
    summary: 'Eliminar una ubicación',
    description: `Elimina un refugio o punto de adopción del sistema.
    
**Nota:** Si la ubicación tiene animales asociados, la eliminación puede fallar dependiendo de las reglas de cascada definidas en la entidad.`,
  })
  @ApiParam({
    name: 'id',
    description: 'UUID de la ubicación a eliminar',
    example: 'd55c0f89-e675-45c4-a709-333ad1534f8c',
  })
  @ApiResponse({ status: 200, description: 'Ubicación eliminada correctamente' })
  @ApiResponse({ status: 400, description: 'El UUID proporcionado no tiene un formato válido' })
  @ApiResponse({ status: 404, description: 'Ubicación no encontrada' })
  @ApiResponse({ status: 409, description: 'No se puede eliminar: la ubicación tiene animales asociados' })
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.locationsService.remove(id);
  }
}