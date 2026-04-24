export const errorInterceptor = ['$q', 'LoggerService', function ($q, LoggerService) {
  return {
    responseError(err) {
      const status = err && err.status != null ? err.status : 0;
      const data = err && err.data ? err.data : null;
      const mapped = {
        status,
        code: (data && data.code) || ('HTTP_' + status),
        message: status === 0
          ? 'Network unavailable. Check your connection.'
          : (data && data.message) || (err && err.statusText) || 'Unexpected error.',
      };
      LoggerService.error('[http]', err && err.config && err.config.method, err && err.config && err.config.url, mapped);
      return $q.reject(mapped);
    },
  };
}];
