import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { SzallashelyListaElem, SzallasKategoria } from '../../modellek';
import { SzallashelyService } from '../../szolgaltatasok/szallashely.service';

@Component({
  selector: 'app-szallashelyek',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './szallashelyek.component.html',
  styleUrl: './szallashelyek.component.css'
})
export class SzallashelyekComponent implements OnInit {
  szallashelyek = signal<SzallashelyListaElem[]>([]);
  nevKereses = '';
  kategoria = '';
  hibaUzenet = '';
  betoltes = false;
  kategoriak: { ertek: SzallasKategoria; nev: string }[] = [
    { ertek: 'Hotel', nev: 'Hotel' },
    { ertek: 'Pension', nev: 'Panzió' },
    { ertek: 'Apartment', nev: 'Apartman' },
    { ertek: 'Guesthouse', nev: 'Vendégház' }
  ];

  constructor(private szallashelySzerviz: SzallashelyService) {}

  ngOnInit() {
    this.frissit();
  }

  frissit() {
    this.betoltes = true;
    this.hibaUzenet = '';
    this.szallashelySzerviz.listaz(this.nevKereses, this.kategoria).subscribe({
      next: lista => {
        this.szallashelyek.set(lista);
        this.betoltes = false;
      },
      error: () => {
        this.hibaUzenet = 'A szálláshelyek betöltése nem sikerült.';
        this.betoltes = false;
      }
    });
  }

  torles(szallashely: SzallashelyListaElem) {
    const biztos = window.confirm(`Biztosan törlöd ezt a szálláshelyet: ${szallashely.name}? A hozzá tartozó foglalások is törlődnek.`);
    if (!biztos) return;

    this.hibaUzenet = '';
    this.szallashelySzerviz.torol(szallashely.id).subscribe({
      next: () => this.frissit(),
      error: () => this.hibaUzenet = 'A szálláshely törlése nem sikerült.'
    });
  }

  kategoriaNeve(kategoria: SzallasKategoria): string {
    return this.kategoriak.find(elem => elem.ertek === kategoria)?.nev ?? kategoria;
  }
}
