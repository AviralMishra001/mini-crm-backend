import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskStatusDto } from './dto/update-task-status.dto';
import { Role } from '@prisma/client';

@Injectable()
export class TasksService {
  constructor(private prisma: PrismaService) {}

  async create(createTaskDto: CreateTaskDto) {
    const { assignedTo, customerId } = createTaskDto;

    // Verify assigned user exists and is an EMPLOYEE
    const assignedUser = await this.prisma.user.findUnique({
      where: { id: assignedTo },
    });

    if (!assignedUser) {
      throw new NotFoundException('Assigned user not found');
    }

    if (assignedUser.role !== Role.EMPLOYEE) {
      throw new BadRequestException('Tasks can only be assigned to employees');
    }

    // Verify customer exists
    const customer = await this.prisma.customer.findUnique({
      where: { id: customerId },
    });

    if (!customer) {
      throw new NotFoundException('Customer not found');
    }

    const task = await this.prisma.task.create({
      data: {
        ...createTaskDto,
        status: createTaskDto.status || 'PENDING',
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        customer: {
          select: {
            id: true,
            name: true,
            email: true,
            phone: true,
          },
        },
      },
    });

    return {
      message: 'Task created successfully',
      task,
    };
  }

  async findAll(userId: string, userRole: Role) {
    const where =
      userRole === Role.EMPLOYEE
        ? { assignedTo: userId } // Employees see only their tasks
        : {}; // Admins see all tasks

    const tasks = await this.prisma.task.findMany({
      where,
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        customer: {
          select: {
            id: true,
            name: true,
            email: true,
            phone: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    return tasks;
  }

  async updateStatus(
    taskId: string,
    updateTaskStatusDto: UpdateTaskStatusDto,
    userId: string,
    userRole: Role,
  ) {
    const task = await this.prisma.task.findUnique({
      where: { id: taskId },
    });

    if (!task) {
      throw new NotFoundException('Task not found');
    }

    // Employees can only update their own tasks
    if (userRole === Role.EMPLOYEE && task.assignedTo !== userId) {
      throw new ForbiddenException(
        'You can only update tasks assigned to you',
      );
    }

    const updatedTask = await this.prisma.task.update({
      where: { id: taskId },
      data: { status: updateTaskStatusDto.status },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        customer: {
          select: {
            id: true,
            name: true,
            email: true,
            phone: true,
          },
        },
      },
    });

    return {
      message: 'Task status updated successfully',
      task: updatedTask,
    };
  }
}