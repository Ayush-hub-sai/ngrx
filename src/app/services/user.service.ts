import { Injectable } from '@angular/core';
import { of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private users = [
    { id: 1, name: 'Bishnu', email: 'bishnu@example.com' },
    { id: 2, name: 'Rahul', email: 'rahul@example.com' },
    { id: 3, name: 'Priya', email: 'priya@example.com' }
  ];

  constructor() { }

  getUsers() {
    return of(this.users);
  }

}
