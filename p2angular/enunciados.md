# Entregable 2: ¡La Arena de Combate! (Dragones contra Robots)

## Objetivo

Construye una **Arena de Escuadrones** interactiva donde se enfrenten **Dragones 🐉** y **Robots 🤖**. Cada combatiente cuenta con puntos de vida, poder de ataque y estado de combate.

El objetivo de esta práctica es consolidar la **reactividad moderna con Signals**, el nuevo **Control Flow (`@for` con `@empty`, `@if`)**, la separación arquitectónica entre un **componente contenedor y un componente hijo (`@Input` y `@Output`)** y la transformación visual con **Pipes**.

## Organización

Para una estructura limpia y desacoplada, la solución debe organizarse en:
- **Componente contenedor (`ChallengeComponent`)**: Custodia el estado reactivo del escuadrón mediante Signals, calcula las métricas globales y gestiona las bajas y curaciones.
- **Componente hijo (`FighterCardComponent`)**: Recibe los datos de un único combatiente mediante `@Input()` y emite eventos hacia el padre (`@Output()`) al recibir daño o curarse.
- **Pipe personalizado**: Transforma y decora el bando o el nivel de poder del luchador en la vista.

El modelo de datos `Fighter` ya está creado y disponible en `src/app/models/fighter.model.ts`.

## Requisitos

1. **Estado reactivo con Signals**:
   - Guarda la lista de combatientes en un `signal<Fighter[]>` con al menos 2 dragones y 2 robots iniciales.
   - Crea señales computadas (`computed`):
     - Puntos de vida totales acumulados por los **Dragones 🐉**.
     - Puntos de vida totales acumulados por los **Robots 🤖**.
     - Mensaje de dominancia: indica qué bando lidera la batalla según la salud restante o **«¡Empate épico!»** si están igualados.
   - Si no queda ningún combatiente en la arena, oculta los totales y el mensaje de dominancia.

2. **Renderizado de la Arena con Control Flow**:
   - Itera los combatientes usando `@for (fighter of fighters(); track fighter.id)`.
   - Incluye el bloque obligatorio **`@empty`**: si se retiran todos los combatientes (la lista queda vacía), debe mostrarse la pancarta:  
     > *«¡La arena está desierta! Todos los combatientes han abandonado el cuadrilátero.»*  
     junto a un botón para reiniciar la batalla.
   - Si todos siguen en la arena pero están **derrotados**, `@empty` no se activa, porque la lista no está vacía. En ese caso muestra con `@if` otra pancarta (por ejemplo *«¡Todos los combatientes han caído en combate! 💀»*), también con el botón de reinicio.

3. **Componente hijo (`FighterCardComponent`)**:
   - Recibe la información del luchador con `@Input({ required: true }) fighter!: Fighter`.
   - Emite eventos al padre con `@Output()`:
     - `attack`: reduce los puntos de vida del combatiente (-15 HP, sin bajar de 0). Su estado pasa a `herido`; si la salud llega a 0, a `derrotado`.
     - `heal`: recupera puntos de vida (+10 HP, sin superar la salud máxima). Si llega a la salud máxima, su estado vuelve a `listo`; si no, queda `herido`. Un combatiente derrotado también se puede curar: vuelve al combate como `herido`.
     - `dismiss`: retira al combatiente de la arena eliminándolo del array.
   - Aplica estilos visuales diferenciados si el combatiente está derrotado.

4. **Pipe personalizado**:
   - Crea un pipe (por ejemplo `factionBadge` o `powerLevel`) que transforme el bando a mayúsculas o añada un emblema visual (ej. `🐉 DRAGÓN ALFA` / `🤖 ROBOT TITÁN`).
   - Usa además un pipe nativo, por ejemplo `percent`, para mostrar el porcentaje de salud restante (`health / maxHealth`).

5. **Reinicio de la partida**:
   - Un botón de reinicio general que devuelva a todos los luchadores a su salud y estado inicial.

## Emojis y presentación

- **🐉** para Dragones y **🤖** para Robots.
- **⚔️** para atacar / recibir daño.
- **🧪** o **💚** para curar puntos de vida.
- **💀** o **🪦** para luchadores caídos.
- **🏆** para el bando que lidera la batalla.
- **🔄** para el botón de reinicio.

## Pistas opcionales

- Para modificar el array dentro del signal sin mutar la referencia, usa `update`:
  ```typescript
  this.fighters.update(current =>
    current.map(f => f.id === id ? { ...f, health: f.health - 15 } : f)
  );
  ```
- Para calcular la salud acumulada de un bando con `computed`:
  ```typescript
  readonly dragonHealth = computed(() =>
    this.fighters()
      .filter(f => f.faction === 'dragon')
      .reduce((sum, f) => sum + Math.max(0, f.health), 0)
  );
  ```
- La cláusula `track fighter.id` en `@for` permite al reconciliador de Angular mover los nodos del DOM sin recrearlos.

## Para entregar

Comprueba que la arena se despliega en `/reto`, que al pulsar los botones de daño y curación los contadores computados se actualizan en vivo, que al vaciar la lista salta el bloque `@empty` y que el botón de reinicio restaura el combate.
