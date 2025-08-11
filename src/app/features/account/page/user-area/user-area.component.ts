import { Component, inject } from '@angular/core';
import { UserStore } from '../../data/user.store';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user-area',
  imports: [],
  templateUrl: './user-area.component.html',
  styleUrl: './user-area.component.scss'
})
export class UserAreaComponent {
  private userStore = inject(UserStore);
  private router = inject(Router);

  onLogout() {
    this.userStore.logout()
    this.router.navigate(['/account'])
  }
}
