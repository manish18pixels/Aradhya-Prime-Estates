import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { AboutUs } from './pages/about-us/about-us';
import { ContactUs } from './pages/contact-us/contact-us';
import { Propeties } from './pages/propeties/propeties';

export const routes: Routes = [
   
    {path: '', component: Home},
    {path: 'about-us', component: AboutUs},
    {path: 'contact', component: ContactUs},
    {path: 'contact-us', redirectTo: 'contact', pathMatch: 'full'},
    {path: 'properties', component: Propeties},
    {path: 'propeties', redirectTo: 'properties', pathMatch: 'full'},
    {path: '**', redirectTo: ''},
    
];
