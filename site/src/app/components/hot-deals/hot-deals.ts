import { Component, OnInit, signal } from '@angular/core';
import { ArticleModel } from '../../models/article-model';
import { ApiService } from '../../services/api-service';
import { FormatHashtagPipe } from '../../pipes/format-hashtag-pipe';

@Component({
  selector: 'app-hot-deals',
  imports: [FormatHashtagPipe],
  templateUrl: './hot-deals.html',
  styleUrl: './hot-deals.scss',
})
export class HotDeals implements OnInit {

  monArticle = signal<ArticleModel | null>(null);

  constructor(private monApiService: ApiService){}

  ngOnInit(): void {
    this.monApiService.getArticle(3).subscribe({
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
