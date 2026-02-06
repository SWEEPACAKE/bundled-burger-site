import { Component, OnInit, signal } from '@angular/core';
import { ApiService } from '../../services/api-service';
import { ArticleModel } from '../../models/article-model';
import { FormatHashtagPipe } from '../../pipes/format-hashtag-pipe';
@Component({
  selector: 'app-header',
  imports: [FormatHashtagPipe],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header implements OnInit {

  monArticle = signal<ArticleModel | null>(null);

  constructor(private monApiService: ApiService) {}

  ngOnInit(): void {
    this.monApiService.getArticle(1).subscribe({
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
