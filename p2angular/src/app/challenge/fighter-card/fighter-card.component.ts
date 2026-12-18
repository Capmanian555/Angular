import { Component, EventEmitter, Input, Output } from '@angular/core';
import { PercentPipe } from '@angular/common';
import { Fighter } from '../../models/fighter.model';
import { FactionBadgePipe } from '../../pipes/faction-badge.pipe';

/**
 * Componente hijo presentacional: pinta a UN combatiente y avisa al padre.
 *
 * - @Input  -> los datos bajan (la ficha completa del combatiente).
 * - @Output -> los avisos suben (solo el id; el padre es quien cambia la lista).
 */
@Component({
  selector: 'app-fighter-card',
  standalone: true,
  imports: [PercentPipe, FactionBadgePipe],
  templateUrl: './fighter-card.component.html',
  styleUrl: './fighter-card.component.css',
})
export class FighterCardComponent {
  @Input({ required: true }) fighter!: Fighter;

  @Output() attack = new EventEmitter<number>();
  @Output() heal = new EventEmitter<number>();
  @Output() dismiss = new EventEmitter<number>();

  get healthRatio(): number {
    return this.fighter.maxHealth > 0 ? this.fighter.health / this.fighter.maxHealth : 0;
  }

  onAttack(): void {
    this.attack.emit(this.fighter.id);
  }

  onHeal(): void {
    this.heal.emit(this.fighter.id);
  }

  onDismiss(): void {
    this.dismiss.emit(this.fighter.id);
  }
}
