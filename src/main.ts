import { bootstrapApplication } from '@angular/platform-browser';
// Application entry point: bootstraps the standalone root component with the global app config.
import { appConfig } from './app/app.config';
import { App } from './app/app';

bootstrapApplication(App, appConfig).catch((err) => console.error(err));
