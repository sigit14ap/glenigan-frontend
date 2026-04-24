import angular from 'angular';
import { AreasApi } from './data-access/areas.api.js';
import { AreasFacade } from './data-access/areas.facade.js';
import { glAreasShell } from './feature-shell/areas-shell.component.js';
import { glAreasTable } from './ui/areas-table.component.js';

export const areasModule = angular
  .module('gl.features.areas', ['gl.core', 'gl.shared'])
  .factory('AreasApi', AreasApi)
  .factory('AreasFacade', AreasFacade)
  .component('glAreasShell', glAreasShell)
  .component('glAreasTable', glAreasTable).name;
