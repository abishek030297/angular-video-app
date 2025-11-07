import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PlayerComponent } from './player.component';
import { PlayerRoutingModule } from './player-routing.module';
import { HttpClientModule } from '@angular/common/http';

@NgModule({
  declarations: [PlayerComponent],
  imports: [CommonModule, HttpClientModule, PlayerRoutingModule]
})
export class PlayerModule {}
