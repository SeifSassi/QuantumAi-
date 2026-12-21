import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';
import { inject, PLATFORM_ID } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss'
})
export class FooterComponent {
  private readonly router = inject(Router);
  private readonly platformId = inject(PLATFORM_ID);

  scrollIfCurrent(event: MouseEvent, path: string) {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    if (isPlatformBrowser(this.platformId) && this.router.url === path) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }
  }

  linkGroups = [
    { title: 'Product', links: [
      { label: 'Features', path: '/features' },
      { label: 'Pricing', path: '/pricing' },
      { label: 'Downloads', path: '/downloads' }
    ] },
    { title: 'Account', links: [
      { label: 'Login', path: '/login' },
      { label: 'Sign up', path: '/signup' }
    ] },
    { title: 'Company', links: [
      { label: 'Home', path: '/' },
      { label: 'Contact', path: '/contact' }
    ] }
  ];
}

