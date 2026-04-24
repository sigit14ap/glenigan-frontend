export const ProjectsApi = ['$http', 'APP_CONFIG', function ($http, APP_CONFIG) {
  return {
    list(query) {
      const q = query || {};
      const params = {};
      if (q.page != null) params.page = q.page;
      if (q.perPage != null) params.per_page = q.perPage;
      if (q.area && q.area !== 'all') params.area = q.area;
      const keyword = q.keyword ? String(q.keyword).trim() : '';
      if (keyword) params.keyword = keyword;
      return $http.get(APP_CONFIG.apiBaseUrl + '/projects', { params }).then((r) => r.data);
    },
  };
}];
