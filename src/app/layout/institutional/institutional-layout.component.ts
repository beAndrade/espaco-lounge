import { Component, HostListener, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { businessConfig, resolveWhatsappUrl } from '../../core/config/business.config';

@Component({
  selector: 'app-institutional-layout',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './institutional-layout.component.html',
  styleUrl: './institutional-layout.component.scss',
})
export class InstitutionalLayoutComponent {
  protected readonly business = businessConfig;
  protected readonly whatsappHref = resolveWhatsappUrl(businessConfig);
  protected readonly menuOpen = signal(false);
  protected readonly navLinks = [
    { path: '/servicos', label: 'Serviços' },
    { path: '/sobre', label: 'Sobre' },
    { path: '/avaliacoes', label: 'Avaliações' },
    { path: '/contato', label: 'Contato' },
    { path: '/curso-megahair', label: 'Curso Mega Hair' },
  ] as const;

  toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.closeMenu();
  }
}