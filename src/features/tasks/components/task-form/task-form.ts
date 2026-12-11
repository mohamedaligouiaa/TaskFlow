import { Component, computed, effect, inject, input, output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Task, TaskDraft } from '../../../projects/models/models/task.model';
import { UserService } from '../../../../app/core/services/user.service';
import { fieldClass } from '../../../../app/shared/utils/field-class';
import { doneNeedsDueDate, notBlank, notInPast } from '../../../../app/shared/validators/task.validators';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './task-form.html',
})
export class TaskForm {
  private fb = inject(FormBuilder);
  private userService = inject(UserService);

  task = input<Task | null>(null);   // null = ajout, sinon modification
  saving = input(false);

  save = output<TaskDraft>();
  cancel = output<void>();

  users = this.userService.users;
  isEdit = computed(() => this.task() !== null);

  readonly priorities: Task['priority'][] = ['Haute', 'Moyenne', 'Basse'];
  readonly statuses: Task['status'][] = ['En attente', 'En cours', 'Terminé'];
  readonly fieldClass = fieldClass;

  private readonly defaults = {
    title: '',
    description: '',
    priority: 'Moyenne' as Task['priority'],
    status: 'En attente' as Task['status'],
    dueDate: '',
    assigneeId: null as number | null,
  };

  form = this.fb.nonNullable.group(
    {
      title: [this.defaults.title, [Validators.required, Validators.minLength(3), notBlank]],
      description: [this.defaults.description, [Validators.maxLength(200)]],
      priority: [this.defaults.priority, Validators.required],
      status: [this.defaults.status, Validators.required],
      dueDate: [this.defaults.dueDate, [Validators.required, notInPast(() => this.task()?.dueDate)]],
      assigneeId: [this.defaults.assigneeId],
    },
    { validators: doneNeedsDueDate },
  );

  constructor() {
    this.userService.load();

    effect(() => {
      const t = this.task();
      if (t) {
        this.form.patchValue({
          title: t.title,
          description: t.description ?? '',
          priority: t.priority,
          status: t.status,
          dueDate: t.dueDate ?? '',
          assigneeId: t.assigneeId ?? null,
        });
      } else {
        this.form.reset(this.defaults);
      }
    });
  }

  showError(name: string, code: string): boolean {
    const c = this.form.get(name);
    return !!c && c.touched && c.hasError(code);
  }

  get groupError(): boolean {
    const f = this.form;
    return f.hasError('doneWithoutDueDate') && (f.controls.status.touched || f.controls.dueDate.touched);
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const v = this.form.getRawValue();
    const value: TaskDraft = {
      title: v.title.trim(),
      description: v.description.trim() || undefined,
      priority: v.priority,
      status: v.status,
      dueDate: v.dueDate,
      assigneeId: v.assigneeId ?? undefined,
    };
    console.log('Tâche saisie :', value);
    this.save.emit(value);
  }
}
