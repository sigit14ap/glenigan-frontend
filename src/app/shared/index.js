import angular from 'angular';
import { glIcon } from './ui/icon.component.js';
import { glPagination } from './ui/pagination.component.js';
import { glSearchField } from './ui/search-field.component.js';
import { glErrorBanner } from './ui/error-banner.component.js';
import { glEmptyState } from './ui/empty-state.component.js';
import { gbpFilter } from './pipes/gbp.filter.js';
import { projectDateFilter } from './pipes/project-date.filter.js';
import { DownloadService } from './utils/download.service.js';

export const sharedModule = angular
  .module('gl.shared', [])
  .component('glIcon', glIcon)
  .component('glPagination', glPagination)
  .component('glSearchField', glSearchField)
  .component('glErrorBanner', glErrorBanner)
  .component('glEmptyState', glEmptyState)
  .filter('gbp', gbpFilter)
  .filter('projectDate', projectDateFilter)
  .factory('DownloadService', DownloadService).name;
