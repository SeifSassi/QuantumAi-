import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HomeNavBarComponent } from './home-nav-bar/home-nav-bar.component';
import { FooterComponent } from './footer/footer.component';
import { HomeBodyComponent } from './home-body/home-body.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    HomeNavBarComponent,
    FooterComponent,
    HomeBodyComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {}
