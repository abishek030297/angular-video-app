import { Component, OnInit, ElementRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import Hls from 'hls.js';
import { VideoService } from '../core/services/video.service';

@Component({
  selector: 'app-player',
  templateUrl: './player.component.html',
  styleUrls: ['./player.component.css']
})
export class PlayerComponent implements OnInit {
  video: any;
  hls: any;
  loading = true;
  error = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private videoService: VideoService,
    public el: ElementRef
  ) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.videoService.getVideos().subscribe({
      next: (data) => {
        this.video = data.find(v => v.id === id);
        if (this.video) {
          this.loadVideo(this.video.url);
        } else {
          this.error = 'Video not found';
          this.loading = false;
        }
      },
      error: () => { this.error = 'Failed to load video'; this.loading = false; }
    });

    document.addEventListener('keydown', this.handleKeys.bind(this));
  }

  ngOnDestroy() {
    document.removeEventListener('keydown', this.handleKeys.bind(this));
    if (this.hls) { this.hls.destroy(); }
  }

  handleKeys(e: KeyboardEvent) {
    const videoEl = this.el.nativeElement.querySelector('video');
    if (!videoEl) return;
    switch(e.key) {
      case ' ':
      case 'Spacebar':
        e.preventDefault();
        videoEl.paused ? videoEl.play() : videoEl.pause();
        break;
      case 'ArrowLeft':
        videoEl.currentTime = Math.max(videoEl.currentTime - 10, 0);
        break;
      case 'ArrowRight':
        videoEl.currentTime = Math.min(videoEl.currentTime + 10, videoEl.duration || Infinity);
        break;
      case 'm':
      case 'M':
        videoEl.muted = !videoEl.muted;
        break;
      case 'Escape':
        this.goBack();
        break;
    }
  }

  loadVideo(url: string) {
    const videoElement = this.el.nativeElement.querySelector('video');
    if (!videoElement) return;
    if (Hls.isSupported()) {
      this.hls = new Hls();
      this.hls.loadSource(url);
      this.hls.attachMedia(videoElement);
      this.hls.on(Hls.Events.MANIFEST_PARSED, () => {
        this.loading = false;
        videoElement.play();
      });
      this.hls.on(Hls.Events.ERROR, (event, data) => {
        console.error('HLS error', data);
        if (data && data.fatal) {
          if (data.type === Hls.ErrorTypes.NETWORK_ERROR) {
            this.hls.startLoad();
          } else if (data.type === Hls.ErrorTypes.MEDIA_ERROR) {
            this.hls.recoverMediaError();
          } else {
            this.hls.destroy();
            this.error = 'Playback error';
          }
        }
      });
    } else {
      videoElement.src = url;
      videoElement.play().catch(e => console.warn('Play prevented', e));
    }

    videoElement.addEventListener('waiting', () => this.loading = true);
    videoElement.addEventListener('playing', () => this.loading = false);
    videoElement.addEventListener('error', (e:any) => { this.error = 'Playback error'; this.loading = false; });
  }

  goBack() {
    this.router.navigate(['/']);
  }
}
