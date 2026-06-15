import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { PostsService } from '../../services/posts.service';
import { CommentsService } from '../../services/comments.service';
import { switchMap } from 'rxjs/operators';

@Component({
  selector: 'app-post-detail',
  templateUrl: './post-detail.component.html',
  styleUrls: ['./post-detail.component.css']
})
export class PostDetailComponent implements OnInit {

  post: any = null;

  comments: any[] = [];

  newComment = {
    name: '',
    email: '',
    body: ''
  };

  constructor(
    private route: ActivatedRoute,
    private postsService: PostsService,
    private commentsService: CommentsService
  ) {}

  ngOnInit(): void {

  this.route.paramMap
    .pipe(

      switchMap(params => {

        const id =
          params.get('id')!;

        return this.postsService
          .getPost(id);

      })

    )
    .subscribe((post: any) => {

      this.post = post;

      this.loadComments(
        post._id
      );

    });

}

  loadComments(postId: string) {

    this.commentsService
      .getComments(postId)
      .subscribe((comments: any) => {

        this.comments = comments;

      });
  }

  saveComment() {

    const id =
      this.route.snapshot.paramMap.get('id');

    if (!id) return;

    this.commentsService
      .create({
        postId: id,
        ...this.newComment
      })
      .subscribe(() => {

        this.newComment = {
          name: '',
          email: '',
          body: ''
        };

        this.loadComments(id);

      });
  }

  deleteComment(id: string) {

    this.commentsService
      .delete(id)
      .subscribe(() => {

        const postId =
          this.route.snapshot.paramMap.get('id');

        if (postId) {
          this.loadComments(postId);
        }

      });
  }
}
