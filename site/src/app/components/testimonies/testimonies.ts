import { Component, CUSTOM_ELEMENTS_SCHEMA, OnInit, signal } from '@angular/core';

import { TestimonyModel } from '../../models/testimony-model';
import { ApiService } from '../../services/api-service';
import { DatePipe } from '@angular/common';


@Component({
  selector: 'app-testimonies',
  imports: [DatePipe],
  schemas:  [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './testimonies.html',
  styleUrl: './testimonies.scss',
})
export class Testimonies implements OnInit {

  mesTemoignages = signal<TestimonyModel[]>([]);

  constructor(private monApiService: ApiService) {}

  ngOnInit(): void {
    this.monApiService.getTestimonies().subscribe({
      next: (response) => {
        this.mesTemoignages.set(JSON.parse(response));
      },
      error: (err) => {
        switch(err.status) {
          case 401:
            console.log('Unauthorized');
            break;
          case 403: 
            console.log('Forbidden')
            break;
        }
      }
    });
  }

  repeat(times: number): number[] {
    return Array(times);
  }

}
