interface FieldState {
  invalid: boolean | null;
  valid: boolean | null;
  touched: boolean | null;
  dirty: boolean | null;
}

/** Classes Tailwind d'un champ : rouge si invalide, vert si valide, neutre sinon. */
export function fieldClass(state: FieldState | null | undefined): string {
  const base =
    'w-full rounded-xl border bg-white/70 px-3 py-2.5 text-sm outline-none transition focus:ring-4';
  const interacted = !!state && (state.touched || state.dirty);

  if (interacted && state!.invalid) {
    return `${base} border-red-400 focus:border-red-500 focus:ring-red-200`;
  }
  if (interacted && state!.valid) {
    return `${base} border-emerald-400 focus:border-emerald-500 focus:ring-emerald-200`;
  }
  return `${base} border-white/70 focus:border-indigo-400 focus:ring-indigo-400/20`;
}
