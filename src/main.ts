import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import {MatChipsModule} from '@angular/material/chips';

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
