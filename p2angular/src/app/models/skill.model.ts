/**
 * Modelo de datos que representa una habilidad o competencia técnica en Angular.
 *
 * Ventajas de usar interfaces estrictas:
 * 1. Tipado estático en controladores y plantillas.
 * 2. Autocompletado y prevención de errores en compilación.
 * 3. Identificador único (id) para la optimización del reconciliador del DOM en @for (track).
 */
export interface Skill {
  readonly id: number;
  name: string;
  category: 'core' | 'reactivity' | 'template' | 'architecture';
  level: 'iniciante' | 'intermedio' | 'avanzado';
  unlocked: boolean;
  registeredAt: Date;
}
