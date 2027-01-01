import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MISSION_PILLARS, SITE_INFO, TEMPLE_GALLERY } from '../../data/site-data';

@Component({
  selector: 'sjs-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {
  readonly site = SITE_INFO;
  readonly pillars = MISSION_PILLARS;
  readonly templeGallery = TEMPLE_GALLERY;
}
