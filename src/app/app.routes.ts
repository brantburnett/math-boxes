import { Routes } from '@angular/router';
import { MultiplicationFactsComponent } from './multiplication-facts/multiplication-facts.component';
import { MultiplicationComponent } from './multiplication/multiplication.component';
import { ThreeDigitSubtractionComponent } from './three-digit-subtraction/three-digit-subtraction.component';

export const routes: Routes = [
  { path: 'multiplication', component: MultiplicationComponent },
  { path: 'multiplication-facts', component: MultiplicationFactsComponent },
  { path: 'three-digit-subtraction', component: ThreeDigitSubtractionComponent },
  { path: '', redirectTo: '/multiplication', pathMatch: 'full' },
  { path: '**', redirectTo: '/multiplication', pathMatch: 'full' },
];
