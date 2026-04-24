import angular from 'angular';
import { CompaniesApi } from './data-access/companies.api.js';
import { CompaniesFacade } from './data-access/companies.facade.js';
import { glCompaniesShell } from './feature-shell/companies-shell.component.js';
import { glCompaniesTable } from './ui/companies-table.component.js';

export const companiesModule = angular
  .module('gl.features.companies', ['gl.core', 'gl.shared'])
  .factory('CompaniesApi', CompaniesApi)
  .factory('CompaniesFacade', CompaniesFacade)
  .component('glCompaniesShell', glCompaniesShell)
  .component('glCompaniesTable', glCompaniesTable).name;
