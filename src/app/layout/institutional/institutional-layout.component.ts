import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { businessConfig } from '../../core/config/business.config';

@Component({
  selector: 'app-institutional-layout',
  imports: [RouterLink, RouterOutlet],
  templateUrl: './institutional-layout.component.html',
  styleUrl: './institutional-layout.component.scss',
})
export class InstitutionalLayoutComponent {
  protected readonly business = businessConfig;
}
