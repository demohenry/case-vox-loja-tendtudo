import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserStore } from '../../data/user.store';


@Component({
  selector: 'app-personal-data',
  imports: [CommonModule],
  templateUrl: './personal-data.component.html',
  styleUrl: './personal-data.component.scss'
})
export class PersonalDataComponent {
  user$ = inject(UserStore).user$;
}
