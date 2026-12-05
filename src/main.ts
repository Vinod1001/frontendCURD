import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { Page1 } from './app/pages/page1/page1';
import { Home } from './app/home/home';
import { ChildTable } from './app/components/child-table/child-table';

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
