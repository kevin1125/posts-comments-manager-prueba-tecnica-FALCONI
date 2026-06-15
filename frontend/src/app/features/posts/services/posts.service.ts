import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import {
  Observable,
  throwError
} from 'rxjs';

import {
  tap,
  delay,
  catchError
} from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class PostsService {

  private api =
    'http://localhost:3000/posts';

  constructor(
    private http: HttpClient
  ) {}

  getPosts(): Observable<any> {

    return this.http.get(this.api).pipe(

      delay(300),

      tap(() => {
        console.log('Posts cargados');
      }),

      catchError(error => {

        console.error(
          'Error obteniendo posts',
          error
        );

        return throwError(
          () => error
        );
      })

    );
  }

  getPost(id: string): Observable<any> {

    return this.http.get(
      `${this.api}/${id}`
    ).pipe(

      tap(() => {
        console.log('Post cargado');
      }),

      catchError(error => {

        console.error(
          'Error obteniendo post',
          error
        );

        return throwError(
          () => error
        );
      })

    );
  }

  create(post: any): Observable<any> {

    return this.http.post(
      this.api,
      post
    );
  }

  update(
    id: string,
    post: any
  ): Observable<any> {

    return this.http.put(
      `${this.api}/${id}`,
      post
    );
  }

  delete(id: string): Observable<any> {

    return this.http.delete(
      `${this.api}/${id}`
    );
  }
}
