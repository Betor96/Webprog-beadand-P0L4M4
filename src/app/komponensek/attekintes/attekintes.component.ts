import { Component, OnInit, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { SzallashelyListaElem, AttekintesAdatok } from '../../modellek';
import { SzallashelyService } from '../../szolgaltatasok/szallashely.service';
import { StatisztikaKartyaComponent } from '../statisztika-kartya/statisztika-kartya.component';

@Component({
  selector: 'app-attekintes',
  standalone: true,
  imports: [DatePipe, StatisztikaKartyaComponent],
  templateUrl: './attekintes.component.html',
  styleUrl: './attekintes.component.css'
})
export class AttekintesComponent implements OnInit {
  szallashelyek = signal<SzallashelyListaElem[]>([]);
  kivalasztottAzonosito = signal('');
  adatok = signal<AttekintesAdatok | null>(null);
  hibaUzenet = '';
  betoltes = false;

  constructor(private szallashelySzerviz: SzallashelyService) {}

  ngOnInit() {
    this.szallashelySzerviz.listaz().subscribe({
      next: lista => {
        this.szallashelyek.set(lista);
        if (lista.length) {
          this.kivalasztottAzonosito.set(lista[0].id);
          this.attekintesBetoltese(lista[0].id);
        }
      },
      error: () => this.hibaUzenet = 'A szálláshelyek betöltése nem sikerült.'
    });
  }

  szallasValtas(azonosito: string) {
    this.kivalasztottAzonosito.set(azonosito);
    this.attekintesBetoltese(azonosito);
  }

  private attekintesBetoltese(azonosito: string) {
    this.betoltes = true;
    this.hibaUzenet = '';
    this.adatok.set(null);
    this.szallashelySzerviz.attekintes(azonosito).subscribe({
      next: valasz => {
        this.adatok.set(valasz);
        this.betoltes = false;
      },
      error: () => {
        this.hibaUzenet = 'Az áttekintés betöltése nem sikerült.';
        this.betoltes = false;
      }
    });
  }
}
