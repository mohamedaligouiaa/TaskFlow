import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

/** 4.1 : titre non composé uniquement d'espaces (le vide est géré par Validators.required) */
export const notBlank: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
  const v = control.value;
  return typeof v === 'string' && v.length > 0 && v.trim().length === 0 ? { blank: true } : null;
};

/** 4.2 : date >= aujourd'hui. `original` = date déjà enregistrée, acceptée telle quelle en modification. */
export function notInPast(original: () => string | undefined | null): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const v = control.value as string | null;
    if (!v || v === original()) return null;
    const [y, m, d] = v.split('-').map(Number);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return new Date(y, m - 1, d) < today ? { pastDate: true } : null;
  };
}

/** 4.3 : validation de groupe : « Terminé » exige une date d'échéance */
export const doneNeedsDueDate: ValidatorFn = (group: AbstractControl): ValidationErrors | null => {
  const status = group.get('status')?.value;
  const due = group.get('dueDate')?.value;
  return status === 'Terminé' && !due ? { doneWithoutDueDate: true } : null;
};
