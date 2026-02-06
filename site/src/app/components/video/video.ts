import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-video',
  imports: [],
  templateUrl: './video.html',
  styleUrl: './video.scss',
})
export class Video {
  isAnimated = signal<boolean>(false);

  togglePlay() {
    this.isAnimated.set(true);
  }

}
