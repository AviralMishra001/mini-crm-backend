import { ApiProperty } from '@nestjs/swagger';
import {
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
} from 'class-validator';
import { TaskStatus } from '@prisma/client';

export class CreateTaskDto {
  @ApiProperty({
    example: 'Follow up with customer',
    description: 'Task title',
  })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({
    example: 'Need to discuss the new product requirements',
    description: 'Task description',
    required: false,
  })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({
    example: 'uuid-of-employee',
    description: 'User ID of the employee to assign this task to',
  })
  @IsUUID()
  @IsNotEmpty()
  assignedTo: string;

  @ApiProperty({
    example: 'uuid-of-customer',
    description: 'Customer ID this task is related to',
  })
  @IsUUID()
  @IsNotEmpty()
  customerId: string;

  @ApiProperty({
    example: 'PENDING',
    enum: TaskStatus,
    description: 'Task status',
    required: false,
    default: 'PENDING',
  })
  @IsEnum(TaskStatus)
  @IsOptional()
  status?: TaskStatus;
}