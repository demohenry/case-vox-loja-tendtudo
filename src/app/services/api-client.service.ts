import { Injectable, inject } from "@angular/core";
import { HttpClient } from "@angular/common/http";

@Injectable({ providedIn: 'root'})
export class ApiClient {
  private http = inject(HttpClient)
  private base = 'https://dummyjson.com'

  get<T>(path: string, params?: Record<string, any>) {
    return this.http.get<T>(`${this.base}${path}`, { params });
  }
}
