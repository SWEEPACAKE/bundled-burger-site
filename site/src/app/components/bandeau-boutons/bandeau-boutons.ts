import { Component, OnInit, signal } from '@angular/core';
import { ApiService } from '../../services/api-service';
import { CategorieModel } from '../../models/categorie-model';

@Component({
  selector: 'app-bandeau-boutons',
  imports: [],
  templateUrl: './bandeau-boutons.html',
  styleUrl: './bandeau-boutons.scss',
})
export class BandeauBoutons implements OnInit {

  listeCategories = signal<CategorieModel[]>([]);

  constructor(private monApiService: ApiService) {}

  ngOnInit() {
    this.monApiService.getCategories().subscribe({
      next: (response) => {
        this.listeCategories.set(JSON.parse(response));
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
    });
  }
  
}
