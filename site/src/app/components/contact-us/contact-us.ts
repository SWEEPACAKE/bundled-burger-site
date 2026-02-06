import { Component, OnInit, signal } from '@angular/core';
import { FormGroup, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ApiService } from '../../services/api-service';
import { ArticleModel } from '../../models/article-model';
import { FormatHashtagPipe } from '../../pipes/format-hashtag-pipe';
@Component({
  selector: 'app-contact-us',
  imports: [ReactiveFormsModule, FormatHashtagPipe],
  templateUrl: './contact-us.html',
  styleUrl: './contact-us.scss',
})
export class ContactUs implements OnInit {

  monArticle = signal<ArticleModel | null>(null);
  isFormulaireSent = signal<boolean>(false);
  monFormulaire: FormGroup;

  constructor(private fb: FormBuilder, private monApiService: ApiService) {

    this.monFormulaire = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.email, Validators.required]],
      message: ['', Validators.required]
    });

  }

  ngOnInit(): void {
    this.monApiService.getArticle(4).subscribe({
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
    });
  }

  submitFormContact() {
    if(this.monFormulaire.valid) {
      const formValues = new FormData();
      for(let key in this.monFormulaire.value) {
        formValues.append(key, this.monFormulaire.value[key]);
      }
      this.monApiService.postFormContact(formValues).subscribe({
        next: (response) => {
          const data = JSON.parse(response);
          if(!data.error) {
            this.isFormulaireSent.set(true);
          } else {
            console.log(data.message);
          }
        }, 
        error: (err) => {
          switch(err.status) {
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

}
