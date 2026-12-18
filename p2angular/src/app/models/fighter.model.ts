/**
 * Bando o facción en la Arena de Batalla.
 */
export type Faction = 'dragon' | 'robot';

/**
 * Estado actual del combatiente.
 */
export type FighterStatus = 'listo' | 'herido' | 'derrotado';

/**
 * Entidad que modela un combatiente en la Arena de Escuadrones.
 * Listo para usar en el Entregable 02 (Arena Dragones vs Robots).
 */
export interface Fighter {
  readonly id: number;
  name: string;
  faction: Faction;
  health: number;
  maxHealth: number;
  attackPower: number;
  status: FighterStatus;
  victories: number;
  registeredAt: Date;
}
