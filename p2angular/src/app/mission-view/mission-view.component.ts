import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CounterLabComponent } from '../components/counter-lab/counter-lab.component';
import { SkillListComponent } from '../components/skill-list/skill-list.component';
import { PipesDemoComponent } from '../components/pipes-demo/pipes-demo.component';

@Component({
  selector: 'app-mission-view',
  standalone: true,
  imports: [
    RouterLink,
    CounterLabComponent,
    SkillListComponent,
    PipesDemoComponent,
  ],
  templateUrl: './mission-view.component.html',
  styleUrl: './mission-view.component.css',
})
export class MissionViewComponent {}
