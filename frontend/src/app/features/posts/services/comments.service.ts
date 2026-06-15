import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class CommentsService {

  private api =
    'http://localhost:3000/comments';

  constructor(
    private http: HttpClient
  ) {}

  getComments(postId: string) {

    return this.http.get(
      `${this.api}?postId=${postId}`
    );
  }

  create(comment: any) {

    return this.http.post(
      this.api,
      comment
    );
  }

  delete(id: string) {

    return this.http.delete(
      `${this.api}/${id}`
    );
  }
}
