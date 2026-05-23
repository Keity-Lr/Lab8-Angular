import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class PersonaService  {

 private apiUrl = 'https://localhost:7088/api/persona';

  constructor(private http: HttpClient) { }

  getPersonas() {

    const headers = new HttpHeaders({
      'ApiKey': '123456'
    });

    return this.http.get<any>(this.apiUrl, { headers });
  }

}
