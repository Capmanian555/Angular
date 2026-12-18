import { Pipe, PipeTransform } from '@angular/core';
import { Faction } from '../models/fighter.model';

/**
 * Pipe puro que decora el bando del combatiente con un emblema.
 *
 * Uso en plantilla: {{ fighter.faction | factionBadge }}
 *   'dragon' -> 🐉 DRAGÓN ALFA
 *   'robot'  -> 🤖 ROBOT TITÁN
 */
@Pipe({
  name: 'factionBadge',
  standalone: true,
})
export class FactionBadgePipe implements PipeTransform {
  transform(value: Faction | null | undefined): string {
    switch (value) {
      case 'dragon':
        return '🐉 DRAGÓN ALFA';
      case 'robot':
        return '🤖 ROBOT TITÁN';
      default:
        return '';
    }
  }
}
