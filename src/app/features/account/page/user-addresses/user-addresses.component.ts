import { CommonModule, NgIf } from '@angular/common';
import { Component, inject } from '@angular/core';
import { UserStore } from '../../data/user.store';
import { map } from 'rxjs';

@Component({
  selector: 'app-user-addresses',
  imports: [CommonModule, NgIf],
  templateUrl: './user-addresses.component.html',
  styleUrl: './user-addresses.component.scss'
})
export class UserAddressesComponent {
  user$ = inject(UserStore).user$


  constructor(){

  }
}
