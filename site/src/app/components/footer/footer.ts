import { Component, Input, OnInit, signal } from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ApiService } from '../../services/api-service';
import { ArticleModel } from '../../models/article-model';
import { NavbarItem } from '../../models/navbar-item-model';

@Component({
  selector: 'app-footer',
  imports: [ReactiveFormsModule],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer implements OnInit {

  monArticle = signal<ArticleModel | null>(null);
  isFormulaireSent = signal<boolean>(false);
  formNewsletter: FormGroup;
  @Input() mesLiens: NavbarItem[] = [];

  constructor(private fb: FormBuilder, private monApiService: ApiService) {
      this.formNewsletter = this.fb.group({
        email: ['', [Validators.required, Validators.email]]
      });
  }

  ngOnInit(): void {
    this.monApiService.getArticle(5).subscribe({
      next: (response) => {
        this.monArticle.set(JSON.parse(response));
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

  subscribeToNewsletter() : void {
    if(this.formNewsletter.valid) {
      const formValues = new FormData();
      for(let key in this.formNewsletter.value) {
        formValues.append(key, this.formNewsletter.value[key]);
      }
      this.monApiService.postSubscriptionToNewsletter(formValues).subscribe({
        next: (response) => {
          const data = JSON.parse(response);
          if(!data.error) {
            this.isFormulaireSent.set(true);
          } else {
            console.log(data.message);
          }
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

}
