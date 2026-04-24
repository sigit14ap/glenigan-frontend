export const AreasApi = ['$http', 'APP_CONFIG', function ($http, APP_CONFIG) {
  return {
    list() {
      return $http.get(APP_CONFIG.apiBaseUrl + '/areas').then((r) => r.data);
    },
  };
}];
