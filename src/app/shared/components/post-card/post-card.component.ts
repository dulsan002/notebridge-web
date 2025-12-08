import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-post-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './post-card.component.html',
  styleUrl: './post-card.component.css'
})
export class PostCardComponent {
  @Input() author: string = '';
  @Input() timeAgo: string = '';
  @Input() content: string = '';
  @Input() likes: number = 0;
  @Input() comments: number = 0;
}
