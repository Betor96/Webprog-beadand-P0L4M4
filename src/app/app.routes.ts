import { Routes } from '@angular/router';
import { hitelesitesOr } from './segitok/hitelesites.guard';
import { KeretrendszerComponent } from './komponensek/keretrendszer/keretrendszer.component';
import { BejelentkezesComponent } from './komponensek/bejelentkezes/bejelentkezes.component';
import { AttekintesComponent } from './komponensek/attekintes/attekintes.component';
import { SzallashelyekComponent } from './komponensek/szallashelyek/szallashelyek.component';
import { SzallashelySzerkesztesComponent } from './komponensek/szallashely-szerkesztes/szallashely-szerkesztes.component';
import { FoglalasokComponent } from './komponensek/foglalasok/foglalasok.component';

export const utak: Routes = [
  { path: 'bejelentkezes', component: BejelentkezesComponent },
  {
    path: '',
    component: KeretrendszerComponent,
    canActivate: [hitelesitesOr],
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'attekintes' },
      { path: 'attekintes', component: AttekintesComponent },
      { path: 'szallashelyek', component: SzallashelyekComponent },
      { path: 'szallashelyek/uj', component: SzallashelySzerkesztesComponent },
      { path: 'szallashelyek/:id/szerkesztes', component: SzallashelySzerkesztesComponent },
      { path: 'foglalasok', component: FoglalasokComponent }
    ]
  },
  { path: '**', redirectTo: 'attekintes' }
];
