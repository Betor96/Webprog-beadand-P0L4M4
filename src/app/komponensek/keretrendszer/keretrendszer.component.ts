import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { HitelesitesService } from '../../szolgaltatasok/hitelesites.service';

@Component({
  selector: 'app-keretrendszer',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './keretrendszer.component.html',
  styleUrl: './keretrendszer.component.css'
})
export class KeretrendszerComponent {
  constructor(private hitelesites: HitelesitesService, private router: Router) {}

  kijelentkezes() {
    this.hitelesites.kijelentkezes();
    this.router.navigate(['/bejelentkezes']);
  }
}
