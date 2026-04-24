import angular from 'angular';
import '@uirouter/angularjs';
import './styles.css';

import { coreModule } from './app/core/index.js';
import { sharedModule } from './app/shared/index.js';
import { layoutModule } from './app/layout/index.js';
import { projectsModule } from './app/features/projects/index.js';
import { companiesModule } from './app/features/companies/index.js';
import { areasModule } from './app/features/areas/index.js';
import { AppComponent } from './app/app.component.js';
import { configureRoutes } from './app/app.routes.js';
import { configureHttp } from './app/app.config.js';

const app = angular.module('gl', [
  'ui.router',
  coreModule,
  sharedModule,
  layoutModule,
  projectsModule,
  companiesModule,
  areasModule,
]);

app.component('glRoot', AppComponent);
app.config(configureRoutes);
app.config(configureHttp);

fetch('/config.json', { cache: 'no-store' })
  .then((r) => (r.ok ? r.json() : null))
  .catch(() => null)
  .then((cfg) => {
    const APP_CONFIG = cfg || {
      apiBaseUrl: 'http://localhost:3000',
      defaultPageSize: 10,
      production: false,
    };
    app.constant('APP_CONFIG', APP_CONFIG);
    angular.element(() => {
      angular.bootstrap(document, ['gl'], { strictDi: true });
    });
  });
