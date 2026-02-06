import { Component, OnInit, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
// import des modèles 
import { NavbarItem } from './models/navbar-item-model';
// import des composants custom 
import { Navbar } from './components/navbar/navbar';
import { Header } from "./components/header/header";
import { BandeauBoutons } from "./components/bandeau-boutons/bandeau-boutons";
import { AboutUs } from "./components/about-us/about-us";
import { HotDeals } from "./components/hot-deals/hot-deals";
import { OurMenu } from "./components/our-menu/our-menu";
import { Testimonies } from "./components/testimonies/testimonies";
import { Video } from "./components/video/video";
import { ContactUs } from "./components/contact-us/contact-us";
import { Footer } from "./components/footer/footer";
import { AuthService } from './services/auth-service';

@Component({
  selector: 'app-root',
  imports: [Navbar, Header, BandeauBoutons, AboutUs, HotDeals, OurMenu, Testimonies, Video, ContactUs, Footer],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {
  
  protected readonly title = signal('burger');

  menuLinks: NavbarItem[] = [];
  footerLinks: NavbarItem[] = [];
  tokenObtenu = signal(false);

  constructor (private monAuthService: AuthService) {

    let menuHome = new NavbarItem(1, "#home", "Home");
    let menuAbout = new NavbarItem(2, "#about-us", "About");
    let menuOurMenu = new NavbarItem(3, "#our-menu", "Our Menu");
    let menuHotDeals = new NavbarItem(4, "#hot-deals", "Hot Deals");
    let menuContactUs = new NavbarItem(5, "#contact-us", "Contact Us");
    let menuOrderNow = new NavbarItem(6, "#contact-us", "Order Now");
    let menuReviews = new NavbarItem(7, "#testimonies", "Reviews");

    this.menuLinks.push(menuHome, menuAbout, menuOurMenu, menuHotDeals, menuContactUs, menuOrderNow);
    this.footerLinks.push(menuHome, menuAbout, menuHotDeals, menuOurMenu, menuReviews, menuContactUs);

  }
  
  async ngOnInit() {
    try {
      await firstValueFrom(this.monAuthService.fetchJwtToken());
      this.tokenObtenu.set(true);
    } catch (err) {
      console.error('Impossible de récupérer le JWT', err);
    }
  }
  
}
