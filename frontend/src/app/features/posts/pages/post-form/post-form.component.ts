import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  Validators
} from '@angular/forms';
import {
  Router,
  ActivatedRoute
} from '@angular/router';

import { PostsService } from '../../services/posts.service';

@Component({
  selector: 'app-post-form',
  templateUrl: './post-form.component.html'
})
export class PostFormComponent implements OnInit {

  form!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private postsService: PostsService,
    private router: Router,
    private route: ActivatedRoute,
  ) {}

  ngOnInit(): void {

    this.form = this.fb.group({
      title: [
        '',
        [
          Validators.required,
          Validators.minLength(3)
        ]
      ],
      body: [
        '',
        [
          Validators.required,
          Validators.minLength(10)
        ]
      ],
      author: [
        '',
        Validators.required
      ]
    });

    const id =
      this.route.snapshot.paramMap.get('id');

    if (id) {

      this.postsService
        .getPost(id)
        .subscribe((post: any) => {

          this.form.patchValue({
            title: post.title,
            body: post.body,
            author: post.author
          });

        });

    }

  }

  save() {

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const id =
      this.route.snapshot.paramMap.get('id');

    if (id) {

      this.postsService
        .update(id, this.form.value)
        .subscribe(() => {

          alert('Post actualizado');

          this.router.navigate(['/']);

        });

    } else {

      this.postsService
        .create(this.form.value)
        .subscribe(() => {

          alert('Post creado');

          this.router.navigate(['/']);

        });

    }
  }
}
