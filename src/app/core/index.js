import angular from 'angular';
import { ThemeService } from './services/theme.service.js';
import { LayoutService } from './services/layout.service.js';
import { LoggerService } from './services/logger.service.js';
import { errorInterceptor } from './interceptors/error.interceptor.js';

export const coreModule = angular
  .module('gl.core', [])
  .factory('ThemeService', ThemeService)
  .factory('LayoutService', LayoutService)
  .factory('LoggerService', LoggerService)
  .factory('errorInterceptor', errorInterceptor).name;
