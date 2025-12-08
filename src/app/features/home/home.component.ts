import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NavbarComponent } from '../../shared/components/navbar/navbar.component';
import { HeroSectionComponent } from '../../shared/components/hero-section/hero-section.component';
import { FeatureCardComponent } from '../../shared/components/feature-card/feature-card.component';
import { CategoryChipComponent } from '../../shared/components/category-chip/category-chip.component';
import { MaterialCardComponent } from '../../shared/components/material-card/material-card.component';
import { PostCardComponent } from '../../shared/components/post-card/post-card.component';
import { FooterComponent } from '../../shared/components/footer/footer.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    RouterLink,
    NavbarComponent,
    HeroSectionComponent,
    FeatureCardComponent,
    CategoryChipComponent,
    MaterialCardComponent,
    PostCardComponent,
    FooterComponent
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {}
