import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-category-chip',
  standalone: true,
  imports: [],
  templateUrl: './category-chip.component.html',
  styleUrl: './category-chip.component.css'
})
export class CategoryChipComponent {
  @Input() label: string = '';
  @Input() icon: string = '';
}
