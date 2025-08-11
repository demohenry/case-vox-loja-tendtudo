import { inject } from "@angular/core";
import { CanActivateFn, Router } from "@angular/router";
import { UserStore } from "../data/user.store";
import { map, take } from "rxjs";

export const loginRedirectGUard: CanActivateFn = () => {
  const userStore = inject(UserStore)
  const router = inject(Router)

  return userStore.isLoggedIn$.pipe(
    take(1),
    map(isLogged => isLogged ? router.createUrlTree(['/account/user']): true)
  )
}
