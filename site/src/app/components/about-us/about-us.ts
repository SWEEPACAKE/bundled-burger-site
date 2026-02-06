import { Component, OnInit, signal } from '@angular/core';
import { ArticleModel } from '../../models/article-model';
import { ApiService } from '../../services/api-service';
import { FormatHashtagPipe } from '../../pipes/format-hashtag-pipe';

@Component({
  selector: 'app-about-us',
  imports: [FormatHashtagPipe],
  templateUrl: './about-us.html',
  styleUrl: './about-us.scss',
})
export class AboutUs implements OnInit {

  monArticle = signal<ArticleModel | null>(null);

  constructor(private monApiService: ApiService){}

  ngOnInit(): void {
    console.log('coucou');
    this.monApiService.getArticle(2).subscribe({
      next: (response) => {
        this.monArticle.set(JSON.parse(response));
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
