import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsNotEmpty } from 'class-validator';
import { Role } from '@prisma/client';

export class UpdateRoleDto {
  @ApiProperty({
    example: 'ADMIN',
    enum: Role,
    description: 'New role for the user',
  })
  @IsEnum(Role)
  @IsNotEmpty()
  role: Role;
}