import {
  Component,
  HostListener,
  input,
  model,
  signal,
  computed,
} from '@angular/core';
import { CommonModule } from '@angular/common';

export interface CodeFile {
  name: string;
  language: 'typescript' | 'html' | 'css';
  code: string;
}

/**
 * Componente Modal Reutilizable para inspeccionar el código fuente en vivo de cada bloque.
 *
 * Características:
 * - Signal Inputs modernos (input(), model()).
 * - Pestañas automáticas para conmutar entre ficheros (.ts, .html, etc.).
 * - Botón de copiado con confirmación visual.
 * - Cierre accesible con tecla Escape o clic fuera.
 */
@Component({
  selector: 'app-code-modal',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './code-modal.component.html',
  styleUrl: './code-modal.component.css',
})
export class CodeModalComponent {
  /** Control de visibilidad bidireccional (Two-way model) */
  readonly isOpen = model<boolean>(false);

  /** Título del bloque inspeccionado */
  readonly title = input<string>('Código fuente');

  /** Lista de archivos con su código */
  readonly files = input<CodeFile[]>([]);

  /** Índice de la pestaña activa */
  readonly activeIndex = signal<number>(0);

  /** Estado de confirmación de copiado */
  readonly isCopied = signal<boolean>(false);

  /** Archivo actualmente seleccionado */
  readonly currentFile = computed(() => {
    const list = this.files();
    const idx = this.activeIndex();
    return list[idx] || list[0] || null;
  });

  @HostListener('window:keydown.escape')
  onEscape(): void {
    if (this.isOpen()) {
      this.close();
    }
  }

  setTab(idx: number): void {
    this.activeIndex.set(idx);
    this.isCopied.set(false);
  }

  close(): void {
    this.isOpen.set(false);
  }

  async copyCurrentCode(): Promise<void> {
    const file = this.currentFile();
    if (!file) return;

    try {
      await navigator.clipboard.writeText(file.code);
      this.isCopied.set(true);
      setTimeout(() => this.isCopied.set(false), 2000);
    } catch {
      // Si falla la API clipboard (p.ej. permisos de navegador)
      this.isCopied.set(false);
    }
  }
}
