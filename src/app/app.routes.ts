import { DownloadsPageComponent } from './downloads-page/downloads-page.component';
import { FeaturesPageComponent } from './features-page/features-page.component';
import { Routes } from '@angular/router';
import { LoginPageComponent } from './login-page/login-page.component';
import { HomeBodyComponent } from './home-body/home-body.component';
import { SignupPageComponent } from './signup-page/signup-page.component';
import { ContactPageComponent } from './contact-page/contact-page.component';
import { PricingPageComponent } from './pricing-page/pricing-page.component';

export const routes: Routes = [
  { path: 'downloads', component: DownloadsPageComponent },
  { path: 'features', component: FeaturesPageComponent },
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


