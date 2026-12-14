import { Component, input } from '@angular/core';

@Component({
  selector: 'app-statisztika-kartya',
  standalone: true,
  template: `
    <div class="statisztika-kartya">
      <span>{{ cim() }}:</span>
      <strong>{{ ertek() }}</strong>
    </div>
  `,
  styles: [`
    .statisztika-kartya {
      padding: 9px;
      border: 1px solid #aaa;
      background: #f2f2f2;
      display: flex;
      justify-content: space-between;
      gap: 8px;
    }

    span {
      color: #222;
      font-size: 13px;
    }

    strong {
      color: #222;
      font-size: 16px;
    }
  `]
})
export class StatisztikaKartyaComponent {
  cim = input.required<string>();
  ertek = input.required<number>();
}
