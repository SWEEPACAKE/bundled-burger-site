import { Component, CUSTOM_ELEMENTS_SCHEMA, OnInit, signal } from '@angular/core';

import { BurgerModel } from '../../models/burger-model';

import { ApiService } from '../../services/api-service';

@Component({
  selector: 'app-our-menu',
  imports: [],
  schemas:  [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './our-menu.html',
  styleUrl: './our-menu.scss',
})
export class OurMenu implements OnInit {
  mesBurgers = signal<BurgerModel[]>([]);

  breakpoints = {
    0: {
      slidesPerView: 1
    },
    768: {
      slidesPerView: 2
    },
    1024: {
      slidesPerView: 3
    }
  };

  constructor(private monApiService: ApiService) {}

  ngOnInit() {
    
    this.monApiService.getBurgers().subscribe({
      next: (response) => {
        this.mesBurgers.set(JSON.parse(response));
      },
      error: (err) => {
        switch (err.status) {
          case 401: 
            console.log('Unauthorized');
            break;
          case 403: 
            console.log('Forbidden');
            break;
        }
      }
    })
  }

}
