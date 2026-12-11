import { Component, computed, effect, input, output } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Project, ProjectDraft } from '../../models/models/project.model';
import { fieldClass } from '../../../../app/shared/utils/field-class';
import { viewChild } from '@angular/core';   // à ajouter aux imports existants


type ProjectModel = Omit<ProjectDraft, 'budget'> & { budget: number | null };

@Component({
  selector: 'app-project-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './project-form.html',
})
export class ProjectForm {
  project = input<Project | null>(null);   // null = création, sinon modification
  saving = input(false);

  save = output<ProjectDraft>();
  cancel = output<void>();
  private ngForm = viewChild<NgForm>('f');

isDirty(): boolean {
  return this.ngForm()?.dirty ?? false;
}
  readonly statuses: Project['status'][] = ['En attente', 'En cours', 'Terminé'];
  readonly fieldClass = fieldClass;
  isEdit = computed(() => this.project() !== null);

  model: ProjectModel = this.emptyModel();

  constructor() {
    // Copie des valeurs : on ne modifie jamais l'objet reçu en input
    effect(() => {
      const p = this.project();
      this.model = p
        ? { name: p.name, description: p.description, status: p.status, startDate: p.startDate, budget: p.budget }
        : this.emptyModel();
    });
  }

  onSubmit(f: NgForm): void {
    if (f.invalid) {
      f.control.markAllAsTouched();
      return;
    }
    const value: ProjectDraft = { ...this.model, budget: this.model.budget as number };
    console.log('Projet saisi :', value);
    this.save.emit(value);
  }

  private emptyModel(): ProjectModel {
    return { name: '', description: '', status: 'En attente', startDate: '', budget: null };
  }

}
