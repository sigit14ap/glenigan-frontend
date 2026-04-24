export const configureHttp = [
  '$httpProvider',
  function ($httpProvider) {
    $httpProvider.interceptors.push('errorInterceptor');
  },
];
