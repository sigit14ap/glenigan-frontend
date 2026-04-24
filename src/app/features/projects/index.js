import angular from 'angular';
import { ProjectsApi } from './data-access/projects.api.js';
import { ProjectsFacade } from './data-access/projects.facade.js';
import { glProjectsShell } from './feature-shell/projects-shell.component.js';
import { glProjectsFilters } from './ui/projects-filters.component.js';
import { glProjectsTable } from './ui/projects-table.component.js';

export const projectsModule = angular
  .module('gl.features.projects', ['gl.core', 'gl.shared'])
  .factory('ProjectsApi', ProjectsApi)
  .factory('ProjectsFacade', ProjectsFacade)
  .component('glProjectsShell', glProjectsShell)
  .component('glProjectsFilters', glProjectsFilters)
  .component('glProjectsTable', glProjectsTable).name;
