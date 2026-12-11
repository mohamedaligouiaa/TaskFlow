import { Component, input, output } from '@angular/core';
import { Task } from '../../../projects/models/models/task.model';
import { User } from '../../../projects/models/models/user.model';
import { TaskItem } from '../task-item/task-item';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [TaskItem],
  templateUrl: './task-list.html',
})
export class TaskList {
  tasks = input.required<Task[]>();
  showAssignee = input(false);
  users = input<User[]>([]);

  taskStatusChange = output<{ taskId: number; status: Task['status'] }>();
  taskDelete = output<number>();
  taskEdit = output<Task>();

  assigneeName(task: Task): string | null {
    return this.users().find(u => u.id === task.assigneeId)?.name ?? null;
  }
}
