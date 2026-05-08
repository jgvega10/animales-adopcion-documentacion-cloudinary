import { Body, Controller, Delete, Get, Param, ParseUUIDPipe, Patch, Post } from "@nestjs/common";
import { UsersService } from "./users.service";
import { CreateUserDto } from "./dto/create-user.dto";
import { UpdateUserDto } from "./dto/update-user.dto";

import { ApiOperation, ApiParam, ApiResponse, ApiTags } from "@nestjs/swagger";


@ApiTags('users')
@Controller('users')
export class UsersController {
  constructor(
    private readonly usersService: UsersService,
  ) {}


  @ApiOperation({ summary: 'Crear un usuario' })
  @ApiResponse({ status: 201, description: 'Usuario creado' })
  @ApiResponse({ status: 400, description: 'Datos inválidos en el body' })
  @ApiResponse({ status: 409, description: 'Email ya registrado' })
  @Post()
  create(@Body() dto: CreateUserDto) {
    return this.usersService.create(dto);
  }


  @ApiOperation({ summary: 'Listar todos los usuarios' })
  @ApiResponse({ status: 200, description: 'Array de usuarios' })
  @Get()
  findAll() {
    return this.usersService.findAll();
  }


  @ApiOperation({ summary: 'Obtener un usuario por UUID' })
  @ApiParam({
    name: 'id',
    description: 'UUID del usuario',
    example: '8ecf0732-df6a-47c2-a3e6-b31068249b09',
  })
  @ApiResponse({ status: 200, description: 'Usuario encontrado' })
  @ApiResponse({ status: 400, description: 'El UUID no tiene un formato válido' })
  @ApiResponse({ status: 404, description: 'Usuario no encontrado' })
  @Get(':id')
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.usersService.findOne(id);
  }


  @ApiOperation({
    summary: 'Actualizar un usuario',
    description: 'Modifica los datos de un usuario existente. Solo se actualizan los campos enviados en el body.',
  })
  @ApiParam({
    name: 'id',
    description: 'UUID del usuario a actualizar',
    example: '8ecf0732-df6a-47c2-a3e6-b31068249b09',
  })
  @ApiResponse({ status: 200, description: 'Usuario actualizado correctamente' })
  @ApiResponse({ status: 400, description: 'Datos inválidos o UUID con formato incorrecto' })
  @ApiResponse({ status: 404, description: 'Usuario no encontrado' })
  @ApiResponse({ status: 409, description: 'El nuevo email ya está registrado por otro usuario' })
  @Patch(':id')
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateUserDto,
  ) {
    return this.usersService.update(id, dto);
  }


  @ApiOperation({ summary: 'Eliminar un usuario' })
  @ApiParam({
    name: 'id',
    description: 'UUID del usuario a eliminar',
    example: '8ecf0732-df6a-47c2-a3e6-b31068249b09',
  })
  @ApiResponse({ status: 200, description: 'Usuario eliminado correctamente' })
  @ApiResponse({ status: 400, description: 'El UUID no tiene un formato válido' })
  @ApiResponse({ status: 404, description: 'Usuario no encontrado' })
  @Delete(':id')
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.usersService.remove(id);
  }


    // ─── Favoritos (ManyToMany) ───────────────────────

  @ApiOperation({
    summary: 'Marcar un animal como favorito',
    description: `Agrega un animal a la lista de favoritos del usuario.

**Reglas de negocio:**
- Tanto el usuario como el animal deben existir.
- Si el animal ya está en favoritos, la operación es idempotente (no duplica).`,
  })
  @ApiParam({
    name: 'id',
    description: 'UUID del usuario',
    example: '8ecf0732-df6a-47c2-a3e6-b31068249b09',
  })
  @ApiParam({
    name: 'animalId',
    description: 'UUID del animal a marcar como favorito',
    example: '0e847a77-a635-4a9c-8732-9497979d4fe4',
  })
  @ApiResponse({ status: 201, description: 'Animal agregado a favoritos' })
  @ApiResponse({ status: 400, description: 'Alguno de los UUIDs no tiene formato válido' })
  @ApiResponse({ status: 404, description: 'Usuario o animal no encontrado' })
  @Post(':id/favorites/:animalId')
  addFavorite(
    @Param('id',       ParseUUIDPipe) userId:   string,
    @Param('animalId', ParseUUIDPipe) animalId: string,
  ) {
    return this.usersService.addFavorite(userId, animalId);
  }


  @ApiOperation({
    summary: 'Listar los animales favoritos del usuario',
    description: 'Devuelve todos los animales marcados como favoritos por el usuario.',
  })
  @ApiParam({
    name: 'id',
    description: 'UUID del usuario',
    example: '8ecf0732-df6a-47c2-a3e6-b31068249b09',
  })
  @ApiResponse({ status: 200, description: 'Lista de animales favoritos' })
  @ApiResponse({ status: 400, description: 'El UUID no tiene un formato válido' })
  @ApiResponse({ status: 404, description: 'Usuario no encontrado' })
  @Get(':id/favorites')
  getFavorites(@Param('id', ParseUUIDPipe) id: string) {
    return this.usersService.getFavorites(id);
  }


  @ApiOperation({
    summary: 'Quitar un animal de favoritos',
    description: 'Elimina un animal de la lista de favoritos del usuario. La operación es idempotente: si el animal no estaba en favoritos, no genera error.',
  })
  @ApiParam({
    name: 'id',
    description: 'UUID del usuario',
    example: '8ecf0732-df6a-47c2-a3e6-b31068249b09',
  })
  @ApiParam({
    name: 'animalId',
    description: 'UUID del animal a quitar de favoritos',
    example: '0e847a77-a635-4a9c-8732-9497979d4fe4',
  })
  @ApiResponse({ status: 200, description: 'Animal eliminado de favoritos' })
  @ApiResponse({ status: 400, description: 'Alguno de los UUIDs no tiene formato válido' })
  @ApiResponse({ status: 404, description: 'Usuario no encontrado' })
  @Delete(':id/favorites/:animalId')
  removeFavorite(
    @Param('id',       ParseUUIDPipe) userId:   string,
    @Param('animalId', ParseUUIDPipe) animalId: string,
  ) {
    return this.usersService.removeFavorite(userId, animalId);
  }
}