import { Pipe, PipeTransform } from '@angular/core';

/**
 * Pipe personalizado para transformar cadenas de texto a MAYÚSCULAS sostenidas.
 *
 * - @Pipe: decorador que registra la clase como tubería de transformación.
 * - standalone: true (estándar en Angular moderno): se importa directamente donde se necesite.
 * - pure: true (por defecto): el método transform() solo se ejecuta cuando cambia
 *   la referencia del valor de entrada, optimizando el rendimiento.
 * - PipeTransform: interfaz de TypeScript que exige implementar transform().
 *
 * Sintaxis en plantilla:
 * {{ valor | mayus }}
 */
@Pipe({
  name: 'mayus',
  standalone: true,
})
export class MayusPipe implements PipeTransform {
  /**
   * Transforma el texto de entrada sin mutar el valor original del componente.
   */
  transform(value: string | null | undefined): string {
    if (!value) {
      return '';
    }
    return value.toUpperCase();
  }
}
