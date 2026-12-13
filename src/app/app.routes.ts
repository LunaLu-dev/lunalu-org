import { Routes } from '@angular/router';
import { SocialsComponent } from './socials/socials.component';
import { PronounsComponent } from './pronouns/pronouns.component';
import { MainMenuComponent } from './main-menu/main-menu.component';
import { NsfwComponent } from './nsfw/nsfw.component';
import { DonateComponent } from './donate/donate.component';

export const routes: Routes = [
  { path: '', redirectTo: '/en', pathMatch: 'full' },
  { path: 'socials', redirectTo: '/en/socials', pathMatch: 'full' },
  { path: ':lang/socials', component: SocialsComponent },
  { path: 'pronouns', redirectTo: '/en/pronouns' },
  { path: ':lang/pronouns', component: PronounsComponent },
  { path: 'nsfw', redirectTo: '/en/nsfw' },
  { path: ':lang/nsfw', component: NsfwComponent },
  { path: 'donate', redirectTo: '/en/donate' },
  { path: ':lang/donate', component: DonateComponent },
  { path: ':lang', component: MainMenuComponent, pathMatch: 'full' },
  { path: '**', redirectTo: '/en' }
];
