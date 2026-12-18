import { Component, signal, computed, effect } from '@angular/core';
import { CodeFile, CodeModalComponent } from '../../shared/components/code-modal/code-modal.component';

@Component({
  selector: 'app-counter-lab',
  standalone: true,
  imports: [CodeModalComponent],
  templateUrl: './counter-lab.component.html',
  styleUrl: './counter-lab.component.css',
})
export class CounterLabComponent {
  /** Signal reactivo de escritura */
  readonly counter = signal<number>(0);

  /** Señales computadas derivadas (solo lectura) */
  readonly double = computed(() => this.counter() * 2);
  readonly squared = computed(() => this.counter() * this.counter());

  /** Control del modal de código */
  readonly showCodeModal = signal<boolean>(false);

  readonly codeFiles: CodeFile[] = [
    {
      name: 'counter-lab.component.ts',
      language: 'typescript',
      code: `import { Component, signal, computed, effect } from '@angular/core';

@Component({
  selector: 'app-counter-lab',
  standalone: true,
  templateUrl: './counter-lab.component.html',
})
export class CounterLabComponent {
  // 1. Writable Signal
  readonly counter = signal<number>(0);

  // 2. Computed Signals (derivados y memoizados)
  readonly double = computed(() => this.counter() * 2);
  readonly squared = computed(() => this.counter() * this.counter());

  constructor() {
    // 3. Effect (side-effect reactivo)
    effect(() => {
      console.log('Contador actualizado:', this.counter());
    });
  }

  // Mutación inmutable con update()
  increment(): void {
    this.counter.update((v) => v + 1);
  }

  decrement(): void {
    this.counter.update((v) => (v > 0 ? v - 1 : 0));
  }

  // Sobrescritura directa con set()
  reset(): void {
    this.counter.set(0);
  }
}`,
    },
    {
      name: 'counter-lab.component.html',
      language: 'html',
      code: `<div class="metrics-row">
  <!-- Lectura de Signals mediante invocación counter() -->
  <div class="metric-box">
    <span>Signal: counter()</span>
    <span class="value">{{ counter() }}</span>
  </div>

  <div class="metric-box">
    <span>Computed: double()</span>
    <span class="value">{{ double() }}</span>
  </div>

  <div class="metric-box">
    <span>Computed: squared()</span>
    <span class="value">{{ squared() }}</span>
  </div>
</div>

<div class="actions">
  <button (click)="increment()">+1 (update)</button>
  <button (click)="decrement()" [disabled]="counter() === 0">-1 (update)</button>
  <button (click)="reset()">Reiniciar (set: 0)</button>
</div>`,
    },
  ];

  constructor() {
    effect(() => {
      console.log(`[CounterLab Effect]: El contador ahora vale ${this.counter()}`);
    });
  }

  increment(): void {
    this.counter.update((v) => v + 1);
  }

  decrement(): void {
    this.counter.update((v) => (v > 0 ? v - 1 : 0));
  }

  reset(): void {
    this.counter.set(0);
  }
}
