import { Component, ViewChild, ViewContainerRef } from '@angular/core';

@Component({
  selector: 'app-post',
  standalone: true,
  template: `<ng-container #comments></ng-container>`,
})
export class PostComponent {
  @ViewChild('comments', { read: ViewContainerRef })
  comments!: ViewContainerRef;

  // You still have to detect scrolling and call this.
  async loadComments() {
    const { CommentsComponent } = await import(
      './comments.component'
    );
    this.comments.createComponent(CommentsComponent);
  }
}
