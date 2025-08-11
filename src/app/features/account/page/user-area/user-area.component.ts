import { Component, inject } from '@angular/core';
import { UserStore } from '../../data/user.store';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Observable } from 'rxjs';
import { User } from '../../../../models/user.model';
import { AsyncPipe, NgIf } from '@angular/common';


@Component({
  selector: 'app-user-area',
  imports: [NgIf, AsyncPipe, RouterOutlet, RouterLinkActive, RouterLink],
  templateUrl: './user-area.component.html',
  styleUrl: './user-area.component.scss'
})
export class UserAreaComponent {
  private userStore = inject(UserStore);
  private router = inject(Router);

  user$: Observable<User | null> = this.userStore.user$

  onLogout() {
    this.userStore.logout()
    this.router.navigate(['/account'])
  }
}
