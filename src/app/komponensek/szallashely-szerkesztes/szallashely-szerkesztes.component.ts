import { Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { SzallasKategoria, SzallashelyAdatok } from '../../modellek';
import { SzallashelyService } from '../../szolgaltatasok/szallashely.service';

@Component({
  selector: 'app-szallashely-szerkesztes',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './szallashely-szerkesztes.component.html',
  styleUrl: './szallashely-szerkesztes.component.css'
})
export class SzallashelySzerkesztesComponent implements OnInit {
  azonosito: string | null;
  szerkesztes: boolean;
  betoltes = false;
  mentesFolyamatban = false;
  hibaUzenet = '';
  urlap = this.fb.group({
    nev: ['', [Validators.required, Validators.pattern(/\S/)]],
    varos: ['', [Validators.required, Validators.pattern(/\S/)]],
    cim: ['', [Validators.required, Validators.pattern(/\S/)]],
    kategoria: ['Hotel', Validators.required],
    leiras: [''],
    standardAr: [0, [Validators.required, Validators.min(0)]],
    superiorAr: [0, [Validators.required, Validators.min(0)]],
    csaladiAr: [0, [Validators.required, Validators.min(0)]]
  });

  constructor(
    private fb: FormBuilder,
    private aktivUtvonal: ActivatedRoute,
    private router: Router,
    private szallashelySzerviz: SzallashelyService
  ) {
    this.azonosito = this.aktivUtvonal.snapshot.paramMap.get('id');
    this.szerkesztes = this.azonosito !== null;
  }

  ngOnInit() {
    if (!this.azonosito) return;
    this.betoltes = true;
    this.szallashelySzerviz.reszletek(this.azonosito).subscribe({
      next: szallashely => {
        this.urlap.patchValue({
          nev: szallashely.name,
          varos: szallashely.location,
          cim: szallashely.address,
          kategoria: szallashely.category,
          leiras: szallashely.description,
          standardAr: szallashely.roomPrices.Standard,
          superiorAr: szallashely.roomPrices.Superior,
          csaladiAr: szallashely.roomPrices.Family
        });
        this.betoltes = false;
      },
      error: () => {
        this.hibaUzenet = 'A szálláshely adatait nem sikerült betölteni.';
        this.betoltes = false;
      }
    });
  }

  mentes() {
    if (this.urlap.invalid || this.mentesFolyamatban) {
      this.urlap.markAllAsTouched();
      return;
    }

    const mezo = this.urlap.getRawValue();
    const adatok: SzallashelyAdatok = {
      name: (mezo.nev ?? '').trim(),
      location: (mezo.varos ?? '').trim(),
      address: (mezo.cim ?? '').trim(),
      category: mezo.kategoria as SzallasKategoria,
      description: mezo.leiras ?? '',
      roomPrices: {
        Standard: Number(mezo.standardAr),
        Superior: Number(mezo.superiorAr),
        Family: Number(mezo.csaladiAr)
      }
    };

    this.hibaUzenet = '';
    this.mentesFolyamatban = true;
    const keres = this.azonosito
      ? this.szallashelySzerviz.modosit(this.azonosito, adatok)
      : this.szallashelySzerviz.letrehoz(adatok);

    keres.subscribe({
      next: () => this.router.navigate(['/szallashelyek']),
      error: valasz => {
        this.hibaUzenet = valasz.error?.message || 'A mentés nem sikerült. Ellenőrizd a megadott adatokat.';
        this.mentesFolyamatban = false;
      }
    });
  }
}
