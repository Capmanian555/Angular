import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Skill } from '../../models/skill.model';
import { ChildCardComponent } from '../child-card/child-card.component';
import { CodeFile, CodeModalComponent } from '../../shared/components/code-modal/code-modal.component';

@Component({
  selector: 'app-skill-list',
  standalone: true,
  imports: [CommonModule, FormsModule, ChildCardComponent, CodeModalComponent],
  templateUrl: './skill-list.component.html',
  styleUrl: './skill-list.component.css',
})
export class SkillListComponent {
  readonly showCodeModal = signal<boolean>(false);

  readonly codeFiles: CodeFile[] = [
    {
      name: 'skill-list.component.html',
      language: 'html',
      code: `<!-- 1. Iteración declarativa con @for y cláusula obligatoria 'track' -->
<div class="cards-grid">
  @for (item of visibleSkills(); track item.id) {
    <!-- 2. Comunicación Padre -> Hijo con @Input ([skill]) y Hijo -> Padre con @Output ((toggleUnlock)) -->
    <app-child-card
      [skill]="item"
      (toggleUnlock)="onToggleUnlock($event)"
      (deleteSkill)="onDeleteSkill($event)"
    />
  } @empty {
    <!-- 3. Bloque @empty: sustituye a *ngIf="items.length === 0" -->
    <div class="empty-state">
      <p>No hay habilidades registradas.</p>
    </div>
  }
</div>`,
    },
    {
      name: 'skill-list.component.ts',
      language: 'typescript',
      code: `export class SkillListComponent {
  // Array inicial de habilidades tipadas
  readonly initialSkills: Skill[] = [ ... ];

  // Signal para dinamizar la lista de habilidades
  readonly skills = signal<Skill[]>(this.initialSkills);

  readonly filterUnlockedOnly = signal<boolean>(false);

  // Computed que recalcula la lista si cambian skills o el filtro
  readonly visibleSkills = computed(() => {
    const list = this.skills();
    return this.filterUnlockedOnly() ? list.filter(s => s.unlocked) : list;
  });

  // Mutación inmutable del Signal de colección
  onToggleUnlock(id: number): void {
    this.skills.update(curr =>
      curr.map(s => s.id === id ? { ...s, unlocked: !s.unlocked } : s)
    );
  }

  onDeleteSkill(id: number): void {
    this.skills.update(curr => curr.filter(s => s.id !== id));
  }
    
  // Método para restaurar las habilidades
  restoreDefaults(): void {
    this.skills.set(this.initialSkills);
  }
}`,
    },
    {
      name: 'child-card.component.ts',
      language: 'typescript',
      code: `@Component({
  selector: 'app-child-card',
  standalone: true,
  templateUrl: './child-card.component.html',
})
export class ChildCardComponent {
  // Flujo Padre -> Hijo: @Input obligatorio
  @Input({ required: true }) skill!: Skill;

  // Flujo Hijo -> Padre: @Output emite el ID al hacer clic
  @Output() toggleUnlock = new EventEmitter<number>();
  @Output() deleteSkill = new EventEmitter<number>();

  onToggle(): void {
    this.toggleUnlock.emit(this.skill.id);
  }
}`,
    },
    {
      name: 'child-card.component.html',
      language: 'html',
      code: `<article class="skill-card">
  <!-- Pipe personalizado 'mayus' -->
  <h3>{{ skill.name | mayus }}</h3>

  <!-- Control de flujo @switch para categorías -->
  @switch (skill.category) {
    @case ('reactivity') { <span class="badge">⚡ REACTIVIDAD</span> }
    @case ('template') { <span class="badge">🎨 PLANTILLAS</span> }
    @default { <span class="badge">⚙️ NÚCLEO</span> }
  }

  <!-- Event binding que activa la emisión hacia el padre -->
  <button (click)="onToggle()">
    {{ skill.unlocked ? 'Bloquear' : 'Desbloquear ✦' }}
  </button>
</article>`,
    },
  ];

  /** Datos iniciales del catálogo (también se usan para restaurar) */
  readonly initialSkills: Skill[] = [
    {
      id: 1,
      name: 'Writable Signals',
      category: 'reactivity',
      level: 'iniciante',
      unlocked: true,
      registeredAt: new Date(2026, 10, 20, 10, 30),
    },
    {
      id: 2,
      name: 'Computed & Effects',
      category: 'reactivity',
      level: 'intermedio',
      unlocked: true,
      registeredAt: new Date(2026, 10, 21, 12, 0),
    },
    {
      id: 3,
      name: 'Control Flow: @for & @empty',
      category: 'template',
      level: 'intermedio',
      unlocked: false,
      registeredAt: new Date(2026, 10, 22, 9, 15),
    },
    {
      id: 4,
      name: 'Pipes Puros & Personalizados',
      category: 'architecture',
      level: 'avanzado',
      unlocked: false,
      registeredAt: new Date(2026, 10, 22, 16, 45),
    },
  ];

  /** Colección reactiva de habilidades */
  readonly skills = signal<Skill[]>(this.initialSkills);

  /** Signal para controlar el filtro de desbloqueados */
  readonly filterUnlockedOnly = signal<boolean>(false);

  // Modelos de enlace bidireccional para alta rápida
  newSkillName = '';
  newSkillCategory: 'core' | 'reactivity' | 'template' | 'architecture' = 'reactivity';

  // Señales computadas derivadas
  readonly totalCount = computed(() => this.skills().length);
  readonly unlockedCount = computed(
    () => this.skills().filter((s) => s.unlocked).length
  );
  readonly progressPercent = computed(() => {
    const total = this.totalCount();
    if (total === 0) return 0;
    return Math.round((this.unlockedCount() / total) * 100);
  });

  readonly visibleSkills = computed(() => {
    const list = this.skills();
    if (this.filterUnlockedOnly()) {
      return list.filter((s) => s.unlocked);
    }
    return list;
  });

  toggleFilter(): void {
    this.filterUnlockedOnly.update((curr) => !curr);
  }

  addSkill(): void {
    const trimmed = this.newSkillName.trim();
    if (!trimmed) return;

    const newSkill: Skill = {
      id: Date.now(),
      name: trimmed,
      category: this.newSkillCategory,
      level: 'iniciante',
      unlocked: false,
      registeredAt: new Date(),
    };

    // Actualización inmutable
    this.skills.update((current) => [...current, newSkill]);
    this.newSkillName = '';
  }

  onToggleUnlock(id: number): void {
    this.skills.update((current) =>
      current.map((s) => (s.id === id ? { ...s, unlocked: !s.unlocked } : s))
    );
  }

  onDeleteSkill(id: number): void {
    this.skills.update((current) => current.filter((s) => s.id !== id));
  }

  clearList(): void {
    this.skills.set([]);
  }

  restoreDefaults(): void {
    this.skills.set(this.initialSkills);
  }
}
