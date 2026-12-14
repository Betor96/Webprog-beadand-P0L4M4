import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { HitelesitesService } from '../../szolgaltatasok/hitelesites.service';

@Component({
  selector: 'app-bejelentkezes',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './bejelentkezes.component.html',
  styleUrl: './bejelentkezes.component.css'
})
export class BejelentkezesComponent {
  hibaUzenet = '';
  kuldesFolyamatban = false;
  urlap = this.fb.group({
    felhasznalonev: ['', Validators.required],
    jelszo: ['', Validators.required]
  });

  constructor(private fb: FormBuilder, private hitelesites: HitelesitesService, private router: Router) {
    if (this.hitelesites.bejelentkezve()) this.router.navigate(['/attekintes']);
  }

  belepes() {
    if (this.urlap.invalid || this.kuldesFolyamatban) {
      this.urlap.markAllAsTouched();
      return;
    }

    this.hibaUzenet = '';
    this.kuldesFolyamatban = true;
    this.hitelesites.belepes(
      this.urlap.controls.felhasznalonev.value ?? '',
      this.urlap.controls.jelszo.value ?? ''
    ).subscribe({
      next: () => this.router.navigate(['/attekintes']),
      error: () => {
        this.hibaUzenet = 'Helytelen felhasználónév vagy jelszó.';
        this.kuldesFolyamatban = false;
      }
    });
  }
}
