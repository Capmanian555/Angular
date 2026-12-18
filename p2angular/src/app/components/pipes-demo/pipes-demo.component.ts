import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MayusPipe } from '../../pipes/mayus.pipe';
import { CodeFile, CodeModalComponent } from '../../shared/components/code-modal/code-modal.component';

@Component({
  selector: 'app-pipes-demo',
  standalone: true,
  imports: [CommonModule, FormsModule, MayusPipe, CodeModalComponent],
  templateUrl: './pipes-demo.component.html',
  styleUrl: './pipes-demo.component.css',
})
export class PipesDemoComponent {
  /** Texto reactivo editable para probar el pipe en vivo */
  readonly sampleText = signal<string>('aprender angular desde cero');

  /** Fecha actual para demostración de DatePipe */
  readonly sampleDate = signal<Date>(new Date());

  /** Control del modal de código */
  readonly showCodeModal = signal<boolean>(false);

  readonly codeFiles: CodeFile[] = [
    {
      name: 'mayus.pipe.ts',
      language: 'typescript',
      code: `import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'mayus',
  standalone: true,
  pure: true, // Por defecto: solo se reejecuta si cambia la referencia
})
export class MayusPipe implements PipeTransform {
  // PipeTransform obliga a implementar la firma transform()
  transform(value: string | null | undefined): string {
    if (!value) return '';
    return value.toUpperCase();
  }
}`,
    },
    {
      name: 'pipes-demo.component.html',
      language: 'html',
      code: `<!-- Pipe personalizado -->
<p>{{ sampleText() | mayus }}</p>

<!-- Pipe nativo DatePipe con formato -->
<p>{{ sampleDate() | date:'EEEE, d MMMM y HH:mm' }}</p>

<!-- Pipe nativo SlicePipe -->
<p>{{ sampleText() | slice:0:15 }}...</p>`,
    },
    {
      name: 'pipes-demo.component.ts',
      language: 'typescript',
      code: `import { Component, signal } from '@angular/core';
import { MayusPipe } from '../../pipes/mayus.pipe';

@Component({
  selector: 'app-pipes-demo',
  standalone: true,
  // Es obligatorio importar MayusPipe en el array imports
  imports: [CommonModule, MayusPipe],
  templateUrl: './pipes-demo.component.html',
})
export class PipesDemoComponent {
  readonly sampleText = signal('aprender angular');
  readonly sampleDate = signal(new Date());
}`,
    },
  ];

  updateText(newVal: string): void {
    this.sampleText.set(newVal);
  }
}
