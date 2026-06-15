import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { PostListComponent } from './features/posts/pages/post-list/post-list.component';
import { PostDetailComponent } from './features/posts/pages/post-detail/post-detail.component';
import { PostFormComponent } from './features/posts/pages/post-form/post-form.component';

const routes: Routes = [
  {
    path: '',
    component: PostListComponent,
  },
  {
    path: 'create',
    component: PostFormComponent,
  },
  {
    path: 'edit/:id',
    component: PostFormComponent,
  },
  {
    path: 'posts/:id',
    component: PostDetailComponent,
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}