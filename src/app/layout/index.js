import angular from 'angular';
import { glSidebar } from './sidebar.component.js';
import { glTopbar } from './topbar.component.js';

export const layoutModule = angular
  .module('gl.layout', ['gl.core', 'gl.shared'])
  .component('glSidebar', glSidebar)
  .component('glTopbar', glTopbar).name;
