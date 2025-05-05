// home-body.component.ts
import { Component, ViewChild, ElementRef, AfterViewInit, OnDestroy } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home-body',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './home-body.component.html',
  styleUrl: './home-body.component.scss'
})
export class HomeBodyComponent implements AfterViewInit, OnDestroy {
  @ViewChild('videoRef') videoRef!: ElementRef<HTMLVideoElement>;
  private observer!: IntersectionObserver;

  ngAfterViewInit() {
    this.setupIntersectionObserver();
  }

  private setupIntersectionObserver() {
    const options = {
      root: null,
      rootMargin: '0px',
      threshold: 0.4
    };

    this.observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.playVideo();
          entry.target.classList.add('visible');
        } else {
          this.pauseVideo();
          entry.target.classList.remove('visible');
        }
      });
    }, options);

    this.observer.observe(this.videoRef.nativeElement);
  }

  private playVideo() {
    const video = this.videoRef.nativeElement;
    if (video.paused) {
      video.play().catch(error => {
        console.log('Video autoplay failed:', error);
      });
    }
  }

  private pauseVideo() {
    const video = this.videoRef.nativeElement;
    if (!video.paused) {
      video.pause();
    }
  }

  ngOnDestroy() {
    if (this.observer) {
      this.observer.disconnect();
    }
  }
}
