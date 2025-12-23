import {ApplicationConfig, LOCALE_ID, provideBrowserGlobalErrorListeners} from '@angular/core';
import {provideRouter} from '@angular/router';
import {provideAnimations} from '@angular/platform-browser/animations';
import {registerLocaleData} from '@angular/common';
import localeNl from '@angular/common/locales/nl';

import {routes} from './app.routes';

// Register Dutch locale
registerLocaleData(localeNl);

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideAnimations(),
    {provide: LOCALE_ID, useValue: 'nl-NL'}
  ],
};
