import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Skill } from '../../models/skill.model';
import { MayusPipe } from '../../pipes/mayus.pipe';

/**
 * Componente Presentacional (Dumb Component).
 *
 * Sigue el principio de flujo unidireccional de datos:
 * 1. DATOS HACIA ABAJO (@Input): Recibe los datos a renderizar desde el padre.
 * 2. EVENTOS HACIA ARRIBA (@Output): Notifica acciones del usuario hacia el padre sin mutar estado global.
 */
@Component({
  selector: 'app-child-card',
  standalone: true,
  imports: [CommonModule, MayusPipe],
  templateUrl: './child-card.component.html',
  styleUrl: './child-card.component.css',
})
export class ChildCardComponent {
  /** Entrada de datos obligatoria */
  @Input({ required: true }) skill!: Skill;

  /** Emisión de eventos al interactuar */
  @Output() toggleUnlock = new EventEmitter<number>();
  @Output() deleteSkill = new EventEmitter<number>();

  onToggle(): void {
    this.toggleUnlock.emit(this.skill.id);
  }

  onDelete(): void {
    this.deleteSkill.emit(this.skill.id);
  }
}
