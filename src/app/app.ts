import {Component, signal} from '@angular/core';
import {Download} from './download/download';

@Component({
  selector: 'app-root',
  imports: [Download],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('xym-download');
}
