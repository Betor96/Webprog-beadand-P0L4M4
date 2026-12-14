import { Component, OnInit, computed, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Foglalas, FoglalasStatusz } from '../../modellek';
import { FoglalasService } from '../../szolgaltatasok/foglalas.service';
import { StatisztikaKartyaComponent } from '../statisztika-kartya/statisztika-kartya.component';

@Component({
  selector: 'app-foglalasok',
  standalone: true,
  imports: [DatePipe, FormsModule, StatisztikaKartyaComponent],
  templateUrl: './foglalasok.component.html',
  styleUrl: './foglalasok.component.css'
})
export class FoglalasokComponent implements OnInit {
  foglalasok = signal<Foglalas[]>([]);
  kivalasztottStatusz = signal('');
  hibaUzenet = '';
  betoltes = false;
  osszesDb = computed(() => this.foglalasok().length);
  fuggoDb = computed(() => this.foglalasok().filter(elem => elem.status === 'Pending').length);
  visszaigazoltDb = computed(() => this.foglalasok().filter(elem => elem.status === 'Confirmed').length);
  lemondottDb = computed(() => this.foglalasok().filter(elem => elem.status === 'Cancelled').length);
  szurtFoglalasok = computed(() => {
    const statusz = this.kivalasztottStatusz();
    return statusz ? this.foglalasok().filter(elem => elem.status === statusz) : this.foglalasok();
  });

  constructor(private foglalasSzerviz: FoglalasService) {}

  ngOnInit() {
    this.frissit();
  }

  frissit() {
    this.betoltes = true;
    this.hibaUzenet = '';
    this.foglalasSzerviz.listaz().subscribe({
      next: lista => {
        this.foglalasok.set(lista);
        this.betoltes = false;
      },
      error: () => {
        this.hibaUzenet = 'A foglalások betöltése nem sikerült.';
        this.betoltes = false;
      }
    });
  }

  statuszNeve(statusz: FoglalasStatusz): string {
    if (statusz === 'Pending') return 'Függőben';
    if (statusz === 'Confirmed') return 'Visszaigazolt';
    return 'Lemondva';
  }

  visszaigazolas(foglalas: Foglalas) {
    if (!window.confirm(`Visszaigazolod ${foglalas.guestName} foglalását?`)) return;
    this.foglalasSzerviz.visszaigazol(foglalas.id).subscribe({
      next: () => this.frissit(),
      error: () => this.hibaUzenet = 'A foglalás visszaigazolása nem sikerült.'
    });
  }

  lemondas(foglalas: Foglalas) {
    if (!window.confirm(`Biztosan lemondod ${foglalas.guestName} foglalását?`)) return;
    this.foglalasSzerviz.lemond(foglalas.id).subscribe({
      next: () => this.frissit(),
      error: () => this.hibaUzenet = 'A foglalás lemondása nem sikerült.'
    });
  }
}
