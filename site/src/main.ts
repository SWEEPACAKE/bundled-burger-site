import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

import { register } from 'swiper/element/bundle';

register();

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));


export function toggleActiveMenus(id: number) {
  let liensDeMenu: any = document.getElementById('monNavbar')?.getElementsByTagName('a');
  for (const element of liensDeMenu) {
    element.classList.remove('active');
  }
  document.getElementById('mobileMenuItem' + id)?.classList.add('active');
  document.getElementById('menuItem' + id)?.classList.add('active');
}

export function highlightHashtags(text: string): string {
  return text.replace(/(#\S+)/g, '<span class="highlight">$1</span>');
}