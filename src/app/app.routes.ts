import { Routes } from '@angular/router';
import { LoginPageComponent } from './login-page/login-page.component';
import { HomeBodyComponent } from './home-body/home-body.component';
import { SignupPageComponent } from './signup-page/signup-page.component';
import { ContactPageComponent } from './contact-page/contact-page.component';
import { PricingPageComponent } from './pricing-page/pricing-page.component';

export const routes: Routes = [
  {
    path: '',
    component: HomeBodyComponent
  },
  {
    path: 'login',
    component: LoginPageComponent
  },
  {
    path: 'signup',
    component: SignupPageComponent
  },
  {
    path: 'contact',
    component: ContactPageComponent
  },
  {
    path: 'pricing',
    component: PricingPageComponent
  }
];
