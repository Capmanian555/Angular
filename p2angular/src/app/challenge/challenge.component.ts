import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Fighter } from '../models/fighter.model';
import { FighterCardComponent } from './fighter-card/fighter-card.component';

/** Daño de un ataque y curación de una poción (según el enunciado). */
const ATTACK_DAMAGE = 15;
const HEAL_AMOUNT = 10;

/**
 * Pantalla del Entregable 02: Arena de Escuadrones (Dragones vs Robots).
 *
 * Componente contenedor: es el único que conoce y modifica la lista.
 * Las tarjetas hijas solo avisan con el id del combatiente.
 */
@Component({
  selector: 'app-challenge',
  standalone: true,
  imports: [RouterLink, FighterCardComponent],
  templateUrl: './challenge.component.html',
  styleUrl: './challenge.component.css',
})
export class ChallengeComponent {
  // Datos de partida: nunca se modifican, solo se copian (así el reinicio funciona)
  readonly initialFighters: Fighter[] = [
    {
      id: 1,
      name: 'Ignis el Temible',
      faction: 'dragon',
      health: 120,
      maxHealth: 120,
      attackPower: 35,
      status: 'listo',
      victories: 4,
      registeredAt: new Date(),
    },
    {
      id: 2,
      name: 'Mecha-Titan v4',
      faction: 'robot',
      health: 150,
      maxHealth: 150,
      attackPower: 30,
      status: 'listo',
      victories: 6,
      registeredAt: new Date(),
    },
    {
      id: 3,
      name: 'Draco del Abismo',
      faction: 'dragon',
      health: 90,
      maxHealth: 90,
      attackPower: 45,
      status: 'listo',
      victories: 2,
      registeredAt: new Date(),
    },
    {
      id: 4,
      name: 'Cyber-Drone Z',
      faction: 'robot',
      health: 80,
      maxHealth: 80,
      attackPower: 25,
      status: 'listo',
      victories: 1,
      registeredAt: new Date(),
    },
  ];

  /** Estado reactivo: la lista de combatientes. */
  readonly fighters = signal<Fighter[]>(this.initialFighters);

  /** Vida total acumulada por los Dragones 🐉. */
  readonly dragonHealth = computed(() =>
    this.fighters()
      .filter((f) => f.faction === 'dragon')
      .reduce((sum, f) => sum + Math.max(0, f.health), 0)
  );

  /** Vida total acumulada por los Robots 🤖. */
  readonly robotHealth = computed(() =>
    this.fighters()
      .filter((f) => f.faction === 'robot')
      .reduce((sum, f) => sum + Math.max(0, f.health), 0)
  );

  /** Bando que lidera la batalla: 'dragon', 'robot' o null si hay empate. */
  readonly leader = computed<'dragon' | 'robot' | null>(() => {
    const dragons = this.dragonHealth();
    const robots = this.robotHealth();
    if (dragons === robots) return null;
    return dragons > robots ? 'dragon' : 'robot';
  });

  /** Mensaje de dominancia. */
  readonly dominanceMessage = computed(() => {
    switch (this.leader()) {
      case 'dragon':
        return '¡Los Dragones dominan la arena!';
      case 'robot':
        return '¡Los Robots dominan la arena!';
      default:
        return '¡Empate épico!';
    }
  });

  /** Hay combatientes en la arena, pero todos están derrotados. */
  readonly allDefeated = computed(() => {
    const list = this.fighters();
    return list.length > 0 && list.every((f) => f.status === 'derrotado');
  });

  /** -15 HP (mínimo 0). Pasa a herido; con 0 HP, a derrotado. */
  onAttack(id: number): void {
    this.fighters.update((current) =>
      current.map((f) => {
        if (f.id !== id) return f;
        const health = Math.max(0, f.health - ATTACK_DAMAGE);
        return { ...f, health, status: health === 0 ? 'derrotado' : 'herido' };
      })
    );
  }

  /** +10 HP (máximo maxHealth). Con la vida completa vuelve a listo; si no, herido. */
  onHeal(id: number): void {
    this.fighters.update((current) =>
      current.map((f) => {
        if (f.id !== id) return f;
        const health = Math.min(f.maxHealth, f.health + HEAL_AMOUNT);
        return { ...f, health, status: health === f.maxHealth ? 'listo' : 'herido' };
      })
    );
  }

  /** Retira al combatiente de la arena. */
  onDismiss(id: number): void {
    this.fighters.update((current) => current.filter((f) => f.id !== id));
  }

  /** Devuelve a todos a su salud y estado iniciales. */
  resetBattle(): void {
    this.fighters.set(this.initialFighters);
  }
}
