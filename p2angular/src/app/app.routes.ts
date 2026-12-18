import { Routes } from '@angular/router';
import { MissionViewComponent } from './mission-view/mission-view.component';
import { ChallengeComponent } from './challenge/challenge.component';

export const routes: Routes = [
  {
    path: '',
    component: MissionViewComponent,
    title: 'Misión 02: Reactividad, Control Flow y Pipes · Angular desde cero',
  },
  {
    path: 'reto',
    component: ChallengeComponent,
    title: 'Entregable 02: Arena de Escuadrones (Dragones vs Robots) · Angular desde cero',
  },
  {
    path: '**',
    redirectTo: '',
  },
];
