import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { Task } from './entities/task.entity';

@Injectable()
export class TasksService {
  private tasks: Task[] = [
    {
      id: 1,
      title: 'Установить NestJS',
      description: 'Развернуть стартовый проект',
      isCompleted: true,
    },
    {
      id: 2,
      title: 'Сдать КТ 1',
      description: 'Написать CRUD и проверить в Postman',
      isCompleted: false,
    },
  ];
  private nextId = 3;

  create(createTaskDto: CreateTaskDto): Task {
    const newTask: Task = {
      id: this.nextId++,
      title: createTaskDto.title,
      description: createTaskDto.description ?? '',
      isCompleted: createTaskDto.isCompleted ?? false,
    };
    this.tasks.push(newTask);
    return newTask;
  }

  findAll(isCompleted?: string, search?: string): Task[] {
    let result = this.tasks;

    if (isCompleted !== undefined) {
      const completedBool = isCompleted === 'true';
      result = result.filter((task) => task.isCompleted === completedBool);
    }

    if (search) {
      const lowerSearch = search.toLowerCase();
      result = result.filter((task) =>
        task.title.toLowerCase().includes(lowerSearch),
      );
    }

    return result;
  }

  findOne(id: number): Task {
    const task = this.tasks.find((item) => item.id === id);
    if (!task) {
      throw new NotFoundException(`Задача с ID ${id} не найдена`);
    }
    return task;
  }

  update(id: number, updateTaskDto: UpdateTaskDto): Task {
    const task = this.findOne(id);
    Object.assign(task, updateTaskDto);
    return task;
  }

  remove(id: number): { deleted: boolean; id: number } {
    const index = this.tasks.findIndex((item) => item.id === id);
    if (index === -1) {
      throw new NotFoundException(`Задача с ID ${id} не найдена`);
    }
    this.tasks.splice(index, 1);
    return { deleted: true, id };
  }
}
