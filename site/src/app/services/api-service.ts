import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  
  private baseUrl = 'http://localhost:8080/';

  constructor(private monHttpClient: HttpClient) {}

  getBurgers() {
    return this.monHttpClient.get(`${this.baseUrl}burgers.php`, {
      responseType: 'text'
    });
  }

  getCategories() {
    return this.monHttpClient.get(`${this.baseUrl}categories.php`, {
      responseType: 'text'
    });
  }

  getArticle(id: number) {
    return this.monHttpClient.get(`${this.baseUrl}article.php?id_article=${id}`, {
      responseType: 'text'
    });
  }

  getTestimonies() {
    return this.monHttpClient.get(`${this.baseUrl}testimonies.php`, {
      responseType: 'text'
    });
  }

  postFormContact(formValues: FormData) {
    return this.monHttpClient.post(`${this.baseUrl}contact.php`, formValues, {
      responseType: 'text'
    });
  }

  postSubscriptionToNewsletter(formValues: FormData) {
    return this.monHttpClient.post(`${this.baseUrl}newsletter.php`, formValues, {
      responseType: 'text'
    });
  }

}
