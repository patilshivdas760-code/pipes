import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { FilterComponent } from './shared/pipes/filter/filter.component';
import { SummaryComponent } from './shared/pipes/summary/summary.component';

import { FilterPipe } from './shared/pipe/filter.pipe';
import { SummaryPipe } from './shared/pipe/summary.pipe';
import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    AppComponent,
    FilterComponent,
    SummaryComponent,
    FilterPipe,
    SummaryPipe
  ],
  imports: [
    BrowserModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
