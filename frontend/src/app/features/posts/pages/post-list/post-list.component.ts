import {
  Component,
  OnInit,
  signal,
  computed
} from '@angular/core';

import { PostsService } from '../../services/posts.service';

@Component({
  selector: 'app-post-list',
  templateUrl: './post-list.component.html'
})
export class PostListComponent
implements OnInit {

  posts = signal<any[]>([]);

  search = signal('');

  filteredPosts = computed(() =>
    this.posts().filter(post =>
      post.title
        .toLowerCase()
        .includes(
          this.search()
            .toLowerCase()
        )
    )
  );

  constructor(
    private postsService: PostsService
  ) {}

  ngOnInit(): void {
    this.loadPosts();
  }

  loadPosts() {

    this.postsService
      .getPosts()
      .subscribe((data: any) => {

        if (data.data) {
          this.posts.set(data.data);
        } else {
          this.posts.set(data);
        }

      });
  }

  deletePost(id: string) {

    if (!confirm('¿Eliminar este post?')) {
      return;
    }

    this.postsService
      .delete(id)
      .subscribe(() => {

        alert('Post eliminado');

        this.loadPosts();

      });
  }

  onSearch(event: Event) {

    const value =
      (event.target as HTMLInputElement)
      .value;

    this.search.set(value);
  }
}
