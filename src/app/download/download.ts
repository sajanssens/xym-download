import {Component} from '@angular/core';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import {MatDatepickerModule} from '@angular/material/datepicker';
import {DateAdapter, MAT_DATE_LOCALE, MatNativeDateModule, NativeDateAdapter} from '@angular/material/core';
import {CommonModule} from '@angular/common';
import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';

@Component({
  selector: 'app-download',
  imports: [
    CommonModule,
    MatFormFieldModule,
    MatInputModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatButtonModule,
    MatIconModule
  ],
  providers: [
    {provide: MAT_DATE_LOCALE, useValue: 'nl-NL'},
    {
      provide: DateAdapter,
      useClass: NativeDateAdapter,
      deps: [MAT_DATE_LOCALE]
    }
  ],
  templateUrl: './download.html',
  styleUrl: './download.scss',
})
export class Download {
  selectedDate: Date | null = null;
  downloadUrl1: string = '';
  downloadUrl2: string = '';

  constructor(private dateAdapter: DateAdapter<Date>) {
    // Set the first day of the week to Sunday (0 = Sunday, 1 = Monday, etc.)
    this.dateAdapter.getFirstDayOfWeek = () => 0;
  }

  onDateChange(date: Date | null) {
    this.selectedDate = date;
    if (date) {
      const formattedDate = this.formatDate(date);
      this.downloadUrl1 = `https://gemist.radio350.nl/13939/${formattedDate}2000.mp3`;
      this.downloadUrl2 = `https://gemist.radio350.nl/13939/${formattedDate}2100.mp3`;
    } else {
      this.downloadUrl1 = '';
      this.downloadUrl2 = '';
    }
  }

  private formatDate(date: Date): string {
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = String(date.getFullYear());
    return `${day}${month}${year}`;
  }
}
