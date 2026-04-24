export const configureRoutes = [
  '$stateProvider', '$urlRouterProvider', '$locationProvider',
  function ($stateProvider, $urlRouterProvider, $locationProvider) {
    $locationProvider.html5Mode(true);
    $urlRouterProvider.otherwise('/projects');

    $stateProvider
      .state('projects', {
        url: '/projects?area&keyword',
        template: '<gl-projects-shell></gl-projects-shell>',
        reloadOnSearch: false,
        data: { breadcrumb: 'Projects' },
      })
      .state('companies', {
        url: '/companies',
        template: '<gl-companies-shell></gl-companies-shell>',
        data: { breadcrumb: 'Companies' },
      })
      .state('areas', {
        url: '/areas',
        template: '<gl-areas-shell></gl-areas-shell>',
        data: { breadcrumb: 'Areas' },
      });
  },
];
