import { Component, OnInit, AfterViewInit, ElementRef } from '@angular/core';
import { VideoService } from '../core/services/video.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit, AfterViewInit {
  videos: any[] = [];
  loading = true;
  error = '';
  focusedIndex = 0;

  constructor(private videoService: VideoService, private router: Router, private el: ElementRef) {}

  ngOnInit() {
    this.videoService.getVideos().subscribe({
      next: data => {
        this.videos = data;
        this.loading = false;
        // ensure first card is focusable
        setTimeout(() => this.focusCard(this.focusedIndex), 50);
      },
      error: err => {
        this.error = err.message;
        this.loading = false;
      }
    });
  }

  ngAfterViewInit() {
    document.addEventListener('keydown', this.handleKeys.bind(this));
  }

  ngOnDestroy() {
    document.removeEventListener('keydown', this.handleKeys.bind(this));
  }

  handleKeys(e: KeyboardEvent) {
    if (this.videos.length === 0) return;
    switch(e.key) {
      case 'ArrowRight':
        this.focusedIndex = Math.min(this.focusedIndex + 1, this.videos.length - 1);
        this.focusCard(this.focusedIndex);
        e.preventDefault();
        break;
      case 'ArrowLeft':
        this.focusedIndex = Math.max(this.focusedIndex - 1, 0);
        this.focusCard(this.focusedIndex);
        e.preventDefault();
        break;
      case 'Enter':
        this.openPlayer(this.videos[this.focusedIndex].id);
        break;
    }
  }

  focusCard(index: number) {
    const cards = this.el.nativeElement.querySelectorAll('.card');
    if (cards && cards[index]) {
      cards[index].focus();
      // ensure in view
      cards[index].scrollIntoView({behavior:'smooth', block:'center'});
    }
  }

  openPlayer(videoId: number) {
    this.router.navigate(['/player', videoId]);
  }
}
