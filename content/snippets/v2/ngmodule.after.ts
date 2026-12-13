import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppComponent } from './app.component';
import { HeroListComponent } from './hero-list.component';
import { HeroService } from './hero.service';

@NgModule({
  imports: [BrowserModule],
  declarations: [AppComponent, HeroListComponent],
  providers: [HeroService],
  bootstrap: [AppComponent],
})
export class AppModule {}
