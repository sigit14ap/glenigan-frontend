export const CompaniesApi = ['$http', 'APP_CONFIG', function ($http, APP_CONFIG) {
  return {
    list(query) {
      const q = query || {};
      const params = {};
      if (q.page != null) params.page = q.page;
      if (q.perPage != null) params.per_page = q.perPage;
      const name = q.name ? String(q.name).trim() : '';
      if (name) params.name = name;
      return $http.get(APP_CONFIG.apiBaseUrl + '/companies', { params }).then((r) => r.data);
    },
  };
}];
