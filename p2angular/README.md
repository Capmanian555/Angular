# 🚀 Misión 02: Reactividad con Signals, Control Flow Moderno y Pipes en Angular

> **Guía técnica y práctica de desarrollo frontend**  
> Versión: **Angular 19+ (Standalone & Zoneless Ready)**

---

## 📋 1. Propósito del Proyecto

Este proyecto profundiza en los mecanismos fundamentales de la reactividad moderna de Angular sin dependencias de backend ni persistencia externa. Se enfoca en:
1. Reemplazar la reactividad implícita de Zone.js por **Signals** (reactividad de granularidad fina).
2. Dominar el **nuevo Control Flow** integrado en el compilador de plantillas (`@if`, `@for` con `@empty`, `@switch`).
3. Estructurar componentes desacoplados con arquitectura **Smart / Dumb** mediante `@Input()` y `@Output()`.
4. Implementar **Pipes puros** y personalizados respetando la inmutabilidad de los datos.
5. Aplicar una **organización profesional de componentes y carpetas** orientada a mantenibilidad.

---

## 🗂️ 2. Arquitectura de Componentes y Ficheros

El proyecto divide responsabilidades en componentes independientes en lugar de concentrar toda la lógica en un solo archivo:

```text
src/app/
├── components/
│   ├── counter-lab/                # Módulo 1: Signals, Computed y Effects
│   │   ├── counter-lab.component.ts
│   │   ├── counter-lab.component.html
│   │   └── counter-lab.component.css
│   ├── skill-list/                 # Módulo 2: @for, @empty, filtros y mutaciones reactivas
│   │   ├── skill-list.component.ts
│   │   ├── skill-list.component.html
│   │   └── skill-list.component.css
│   ├── child-card/                 # Componente hijo presentacional (@Input/@Output)
│   │   ├── child-card.component.ts
│   │   ├── child-card.component.html
│   │   └── child-card.component.css
│   └── pipes-demo/                 # Módulo 3: Demostración de Pipes nativos y personalizados
│       ├── pipes-demo.component.ts
│       ├── pipes-demo.component.html
│       └── pipes-demo.component.css
├── models/
│   └── skill.model.ts              # Contrato de datos: Skill
├── pipes/
│   └── mayus.pipe.ts               # Pipe puro (PipeTransform)
├── app.component.ts                # Shell / Orquestador de la vista
├── app.component.html
├── app.component.css
├── app.config.ts
└── app.routes.ts
```

---

## 💡 3. Conceptos Técnicos Fundamentales

### 3.1. Signals vs. Reactividad Tradicional (Zone.js)
Tradicionalmente, Angular dependía de `zone.js` para interceptar cualquier evento asíncrono (`click`, `setTimeout`, `fetch`) y ejecutar el ciclo de detección de cambios (*dirty checking*) en todo el árbol de componentes.

**Con Signals:**
- Un **Signal** es un contenedor reactivo que notifica directamente a los consumidores que lo leen.
- Angular sabe **exactamente** qué nodo del DOM debe actualizarse, logrando un rendimiento quirúrgico.

#### Sintaxis y Operaciones:
```typescript
// 1. Declaración con tipado estricto
const counter = signal<number>(0);

// 2. Lectura reactiva (se invoca como función sin argumentos)
console.log(counter());

// 3. Mutación directa (set)
counter.set(10);

// 4. Transformación inmutable basada en el valor previo (update)
counter.update(valorActual => valorActual + 1);
```

> ⚠️ **Inmutabilidad en colecciones:**  
> Cuando el Signal contiene un array o un objeto (p. ej. `signal<Skill[]>`), **NUNCA** debes hacer `skills().push(nuevaSkill)`. Si mutas la referencia interna, el detector de cambios no podrá saber con fiabilidad que el array cambió. Debes devolver una copia nueva usando inmutabilidad:
> ```typescript
> skills.update(current => [...current, nuevaSkill]);
> ```

---

### 3.2. Señales Derivadas (`computed`) y Efectos (`effect`)

#### `computed()`:
- Genera un signal de **solo lectura** calculado a partir de otros signals.
- Posee **memoización automática**: si sus dependencias no cambian, devuelve el resultado cacheado.
- Es evaluado de forma **perezosa (*lazy*)**.
```typescript
const count = signal(2);
const double = computed(() => count() * 2); // Devuelve 4 automáticamente
```

#### `effect()`:
- Se ejecuta cada vez que cambia cualquiera de los signals leídos en su cuerpo.
- Diseñado exclusivamente para **efectos colaterales** (*side effects*): logs, analítica, almacenamiento temporal o sincronización con APIs externas (WebSockets, Canvas).
- **Nunca** debe usarse para modificar otros signals dentro del efecto salvo casos justificados.

---

### 3.3. Control Flow Moderno del Compilador

Angular 17+ reemplazó las directivas `*ngIf`, `*ngFor` y `*ngSwitch` por bloques nativos integrados en el analizador sintáctico del compilador:

#### A) `@for` con cláusula obligatoria `track` y bloque `@empty`
```html
@for (item of skills(); track item.id) {
  <app-child-card [skill]="item" />
} @empty {
  <!-- Se renderiza de forma automática y declarativa si skills() está vacío [] -->
  <div class="empty-state">No hay habilidades registradas.</div>
}
```
- **¿Por qué `track` es obligatorio?**  
  Permite al algoritmo de reconciliación identificar unívocamente cada elemento del DOM. Si se reordena o elimina un elemento, Angular no destruye ni recrea toda la lista, solo mueve el nodo correspondiente.
- **¿Por qué `@empty` es una mejora de diseño?**  
  Evita tener que escribir elementos extra con `*ngIf="skills.length === 0"`, haciendo el código más legible y eliminando comprobaciones duplicadas.

#### B) `@if`, `@else if`, `@else`
```html
@if (progress() === 100) {
  <span class="badge-gold">Completado</span>
} @else if (progress() >= 50) {
  <span class="badge-silver">En progreso</span>
} @else {
  <span class="badge-bronze">Iniciando</span>
}
```

#### C) `@switch`, `@case`, `@default`
```html
@switch (skill.category) {
  @case ('reactivity') { <span>⚡ Reactividad</span> }
  @case ('template') { <span>🎨 Plantillas</span> }
  @default { <span>⚙️ General</span> }
}
```

---

### 3.4. Comunicación de Componentes: Patrón Smart / Dumb

En arquitecturas frontend profesionales separamos la lógica en dos tipos de componentes:

1. **Smart Component (`SkillListComponent`):**
   - Conoce y gestiona el estado (Signals).
   - Define las funciones que modifican los datos (`addSkill`, `onToggleUnlock`, `onDeleteSkill`).
   - Pasa los datos hacia los hijos y escucha sus eventos.

2. **Dumb / Presentational Component (`ChildCardComponent`):**
   - No almacena estado propio ni sabe de dónde vienen los datos.
   - Recibe información mediante **`@Input({ required: true })`**.
   - Emite eventos al usuario mediante **`@Output() EventEmitter<T>`**.

```text
       [SkillListComponent (Smart)]
                    │
           [skill]  │  (toggleUnlock)="onToggleUnlock($event)"
            @Input  ▼  @Output
          [ChildCardComponent (Dumb)]
```

---

### 3.5. Pipes: Transformación Pura en la Vista

Un Pipe recibe un dato de entrada y lo formatea para la vista **sin modificar la variable original**.

- **Implementación de `MayusPipe`:**
  Implementa la interfaz `PipeTransform` con el método `transform(value: string): string`.
- **Pureza de los Pipes (`pure: true`):**  
  Angular solo reejecuta el método `transform()` si la referencia del argumento de entrada cambia. Esto previene pérdidas de rendimiento al renderizar listas grandes.
- **Pipes Nativos demostrados:**
  - `DatePipe`: `{{ fecha | date:'EEEE, d MMMM y HH:mm' }}`
  - `SlicePipe`: `{{ texto | slice:0:15 }}`

---

## 🛠️ 4. Guía de Ejecución Local

Para levantar el servidor de desarrollo y probar la interactividad:

```bash
# Entrar a la carpeta del proyecto
cd p2angular

# Levantar servidor de desarrollo en http://localhost:4200
npm start
```

---

## 🎯 5. Preguntas de Autoevaluación

1. **¿Qué diferencia existe entre `.set()` y `.update()` en un Signal?**  
   `.set()` reemplaza el valor directamente sin importar el valor anterior. `.update()` recibe una función pura que toma el valor previo como parámetro y devuelve el nuevo valor transformado.
2. **¿Por qué `@empty` mejora a `*ngIf` en una lista iterada?**  
   Porque está integrado directamente en la estructura de iteración `@for`. Se compila de forma atómica y evita comprobaciones manuales sobre `length` o variables auxiliares en el controlador.
3. **¿Qué ocurre si mutas un array dentro de un Signal usando `.push()`?**  
   Se viola el principio de inmutabilidad. Aunque el array en memoria tiene un elemento más, la referencia al array es la misma, por lo que los observadores y señales computadas dependientes podrían no recalcularse correctamente.
4. **¿Por qué la directiva `@for` exige la cláusula `track`?**  
   Para optimizar la manipulación del DOM mediante claves de reconciliación, evitando destruir y recrear nodos que no han cambiado.
