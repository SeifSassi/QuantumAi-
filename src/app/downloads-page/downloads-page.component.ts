import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-downloads-page',
  standalone: true,
  imports: [RouterLink],
  template: `<main><p>NEXTWAVEAI / DOWNLOADS</p><h1>Choose your platform</h1>
    <p>Installers are not available in this preview.</p>
    <a routerLink="/features">Explore features →</a></main>`,
  styles: [`main{max-width:900px;margin:auto;padding:6rem 5%;color:#ddd}h1{font-size:clamp(2.5rem,6vw,4.5rem);letter-spacing:-.04em}h1,p:first-child,a{color:#c6aa70}a{display:inline-block;margin-top:1rem}`]
})
export class DownloadsPageComponent {}
