import { inject } from '@angular/core';
import { CanMatchFn, Router, UrlTree } from '@angular/router';
import { map, take } from 'rxjs/operators';
import { UserStore } from '../data/user.store';

export const authGuard: CanMatchFn = (route, segments) => {
  const userStore = inject(UserStore)
  const router = inject(Router)

  const url = '/' + segments.map(s => s.path).join('/')

  return userStore.isLoggedIn$.pipe(
    take(1),
    map(isLogged => {
      if(isLogged) return true
      return router.createUrlTree(['/account/login'], {
        queryParams: { returnUrl: url }
      }) as UrlTree
    })
  )
}
