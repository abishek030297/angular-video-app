import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, delay } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class VideoService {
  constructor(private http: HttpClient) {}

  getVideos(): Observable<any[]> {
    return this.http.get<any[]>('/assets/mock-videos.json').pipe(
      delay(200),
      catchError(err => {
        console.error('Error fetching videos:', err);
        return throwError(() => new Error('Failed to load videos'));
      })
    );
  }
}
