import { Component, signal } from '@angular/core';
import { HeaderComponent } from './components/header';
import { GalleryComponent } from './components/gallery';
import { FooterComponent } from './components/footer';

@Component({
  selector: 'app-root',
  imports: [HeaderComponent, GalleryComponent, FooterComponent],
  templateUrl: './app.html',
})
export class AppComponent {
  readonly onlyFavorites = signal(false);
  readonly reset = signal(0);

  showGallery(favorites: boolean): void {
    this.onlyFavorites.set(favorites);
    this.reset.update((value) => value + 1);
  }
}
