import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-material-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './material-card.component.html',
  styleUrl: './material-card.component.css'
})
export class MaterialCardComponent {
  @Input() title: string = '';
  @Input() description: string = '';
  @Input() category: string = '';
  @Input() fileType: string = 'PDF';
  @Input() author: string = '';
  @Input() downloads: number = 0;
}
