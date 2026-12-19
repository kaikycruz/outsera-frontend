import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { HttpClientModule } from '@angular/common/http'
import { AppComponent } from './app.component';
import { DashboardComponent } from './dashboard/dashboard/dashboard.component';
import { YearsWithMultipleWinnersComponent } from './dashboard/years-with-multiple-winners/years-with-multiple-winners.component';
import { TopStudiosComponent } from './dashboard/top-studios/top-studios.component';
import { ProducerIntervalsComponent } from './dashboard/producer-intervals/producer-intervals.component';
import { WinnersByYearComponent } from './dashboard/winners-by-year/winners-by-year.component';
import { FormsModule } from '@angular/forms';
import { MovieListComponent } from './movies/movie-list/movie-list.component';
import { SidebarComponent } from './layout/sidebar/sidebar.component';

@NgModule({
  declarations: [
    AppComponent,
    DashboardComponent,
    YearsWithMultipleWinnersComponent,
    TopStudiosComponent,
    ProducerIntervalsComponent,
    WinnersByYearComponent,
    MovieListComponent,
    SidebarComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
