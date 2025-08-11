import { Injectable, inject } from '@angular/core';
import { BehaviorSubject, catchError, map, of, switchMap, tap } from 'rxjs';
import { ApiClient } from '../../../services/api-client.service';
import { User, UsersResponse } from '../../../models/user.model';

const KEY = 'fs_user_v1'

@Injectable({ providedIn: 'root'})
export class UserStore {
  private api = inject(ApiClient)

  private _user$ = new BehaviorSubject<User | null>(this.restore())

  user$ = this._user$.asObservable()
  isLoggedIn$ = this._user$.pipe(map(user => !!user))

  private persistAndSet(user: User) {
  sessionStorage.setItem(KEY, JSON.stringify(user))
  this._user$.next(user)
  }

login(identity: string, password: string) {
  const id = (identity ?? '').trim().toLowerCase()
  const pwd = (password ?? '').trim()

  if(!id || !pwd){
    return of({ ok: false as const, message: 'Informe usuário e senha'})
  }

  return this.api.get<UsersResponse>('/users?limit=100').pipe(
    map(res => res.users.find(user =>
    (user.username?.toLowerCase() === id) ||(user.email?.toLowerCase() === id)
    ) ?? null),

    map(user => {
      if (!user) {
        return { ok: false as const, message: 'Usuário não encontrado.' };
      }

      const userPassword = (user as any).password as string | undefined;
      if (!userPassword || userPassword !== pwd) {
        return { ok: false as const, message: 'Senha inválida.' };
      }

      const { password: _omit, ...safeUser } = user as any;
      this.persistAndSet(safeUser as User);

      return { ok: true as const };
    }),

    catchError(() => of({ ok: false as const, message: 'Erro ao autenticar. Tente novamente'}))
  )
}

  logout() {
    sessionStorage.removeItem(KEY)
    this._user$.next(null)
  }

  private restore(): User | null {
    try {
      const raw = sessionStorage.getItem(KEY)
      return raw ? JSON.parse(raw) as User : null
    } catch {
      return null
    }
  }
}
