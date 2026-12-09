import { Component, OnDestroy } from '@angular/core';
import { TranslatePipe } from '../../i18n/translate.pipe';

interface MediaPreview {
  name: string;
  url: string;
}

@Component({
  imports: [TranslatePipe],
  selector: 'app-sell',
  styleUrl: './sell.css',
  templateUrl: './sell.html',
})
export class Sell implements OnDestroy {
  imagePreviews: MediaPreview[] = [];
  videoPreviews: MediaPreview[] = [];
  mediaError = '';
  submissionMessage = '';

  onImagesSelected(event: Event): void {
    const input = event.currentTarget;
    if (!(input instanceof HTMLInputElement)) return;

    this.revokePreviews(this.imagePreviews);
    this.imagePreviews = [];
    this.mediaError = '';
    const files = Array.from(input.files ?? []);
    const images = files.filter((file) => file.type.startsWith('image/'));

    if (images.length !== files.length) {
      this.mediaError = 'sellImageError';
    }

    this.imagePreviews = this.createPreviews(images);
  }

  onVideosSelected(event: Event): void {
    const input = event.currentTarget;
    if (!(input instanceof HTMLInputElement)) return;

    this.revokePreviews(this.videoPreviews);
    this.videoPreviews = [];
    this.mediaError = '';
    const files = Array.from(input.files ?? []);
    const videos = files.filter((file) => file.type.startsWith('video/'));

    if (videos.length !== files.length) {
      this.mediaError = 'sellVideoError';
    }

    this.videoPreviews = this.createPreviews(videos);
  }

  onSubmit(event: Event): void {
    event.preventDefault();
    const form = event.currentTarget;
    if (!(form instanceof HTMLFormElement) || !form.reportValidity()) return;

    this.submissionMessage = 'sellNotSubmitted';
  }

  ngOnDestroy(): void {
    this.revokePreviews(this.imagePreviews);
    this.revokePreviews(this.videoPreviews);
  }

  private createPreviews(files: File[]): MediaPreview[] {
    return files.map((file) => ({
      name: file.name,
      url: URL.createObjectURL(file),
    }));
  }

  private revokePreviews(previews: MediaPreview[]): void {
    previews.forEach((preview) => URL.revokeObjectURL(preview.url));
  }
}
