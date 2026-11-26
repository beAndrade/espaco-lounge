import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { businessConfig, resolveWhatsappUrl } from '../../core/config/business.config';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {
  protected readonly business = businessConfig;
  protected readonly whatsappHref = resolveWhatsappUrl(businessConfig);
}