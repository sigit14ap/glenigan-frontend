export const DownloadService = ['$http', function ($http) {
  return {
    downloadBlob(url, filename, params) {
      const p = {};
      if (params) {
        Object.keys(params).forEach((k) => {
          const v = params[k];
          const trimmed = v == null ? '' : String(v).trim();
          if (trimmed) p[k] = trimmed;
        });
      }
      $http.get(url, { params: p, responseType: 'blob' }).then((res) => {
        const blob = res.data;
        const objectUrl = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = objectUrl;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(objectUrl);
      });
    },
  };
}];
