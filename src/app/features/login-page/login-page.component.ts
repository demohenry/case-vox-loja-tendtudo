import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { UserStore } from '../account/data/user.store';
import { take } from 'rxjs';
import { ButtonComponent } from "../../components/button/button.component";

@Component({
  standalone: true,
  selector: 'app-login-page',
  imports: [CommonModule, ReactiveFormsModule, ButtonComponent],
  templateUrl: './login-page.component.html',
  styleUrls: ['./login-page.component.scss']
})
export class LoginPageComponent {
  private formBuilder = inject(FormBuilder)
  private userStore = inject(UserStore)
  private router = inject(Router)
  private route = inject(ActivatedRoute)

  pending = false
  errorMsg = ''

  showPassword = false

  togglePasswordVisibility() {
    this.showPassword = !this.showPassword
  }

  form = this.formBuilder.group({
    identity: ['', [Validators.required]],
    password: ['', [Validators.required, Validators.minLength(3)]]
  })

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched()
      return
    }

    this.pending = true;
    this.errorMsg = ''

    let { identity, password } = this.form.getRawValue()
    identity = (identity ?? '').trim();

    this.userStore.login(identity!, password!)
      .pipe(take(1))
      .subscribe(res => {
        this.pending = false

        if (res.ok) {
          const replaceUrl = this.route.snapshot.queryParamMap.get('returnUrl');
          const target = replaceUrl || '/account/user'
          this.router.navigateByUrl(target, { replaceUrl: true});
        } else {
          this.errorMsg = res.message ?? 'Falha no login';
        }
    }, () => {
      this.pending = false
      this.errorMsg = "Falha no Login"
    });
  }
}
