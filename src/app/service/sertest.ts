import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class Sertest {
 private http = inject(HttpClient);

  apiUrl = 'https://localhost:7057/api/employee';

  getEmployees() {
    return this.http.get(this.apiUrl);
  }

  addEmployee(data: any) {
    return this.http.post(this.apiUrl, data);
  }

  updateEmployee(id:any, data: any) {
    return this.http.put(`${this.apiUrl}/${id}`, data);
  }

  deleteEmployee(id:any) {
    return this.http.delete(`${this.apiUrl}/${id}`);
    
  }
}
