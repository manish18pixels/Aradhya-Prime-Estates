import { Component, OnDestroy, OnInit, signal } from '@angular/core';
import { TranslatePipe } from '../../i18n/translate.pipe';
import { RouterLink } from '@angular/router';

@Component({
  imports: [TranslatePipe, RouterLink],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home implements OnInit, OnDestroy {
  readonly landSlides = [
    {
      kicker: 'Land for sale · Masaurhi, India',
      title: '',
      description: 'Explore residential land in the locations you love and make room for what comes next.',
      image: '/image1.jpeg',
    },
    {
      kicker: 'Commercial opportunities',
      title: '',
      description: 'Discover land options for your next business, investment, or development project.',
      image: '/image2.png',
    },
    {
      kicker: 'A place to put down roots',
      title: '',
      description: 'Browse land listings and find a setting that feels right for the future you imagine.',
      image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=2000&q=90',
    },
  ];
  activeLandSlide = signal(0);
  isLandCarouselPaused = signal(false);
  private carouselTimer: ReturnType<typeof setInterval> | undefined;

  ngOnInit(): void {
    this.startLandCarousel();
  }

  ngOnDestroy(): void {
    this.stopLandCarousel();
  }

  showLandSlide(index: number): void {
    this.activeLandSlide.set(index);
    if (!this.isLandCarouselPaused()) {
      this.startLandCarousel();
    }
  }

  toggleLandCarousel(): void {
    const isPaused = !this.isLandCarouselPaused();
    this.isLandCarouselPaused.set(isPaused);
    if (isPaused) {
      this.stopLandCarousel();
    } else {
      this.startLandCarousel();
    }
  }

  private startLandCarousel(): void {
    this.stopLandCarousel();
    this.carouselTimer = setInterval(() => {
      this.activeLandSlide.update((index) => (index + 1) % this.landSlides.length);
    }, 3000);
  }

  private stopLandCarousel(): void {
    if (this.carouselTimer !== undefined) {
      clearInterval(this.carouselTimer);
      this.carouselTimer = undefined;
    }
  }
}
