const KEYWORD_DEBOUNCE_MS = 300;

export const glProjectsShell = {
  template: `
    <div class="max-w-[1480px] w-full mx-auto p-4 sm:p-6 lg:p-7">
      <div class="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 sm:gap-5 mb-5 sm:mb-6">
        <div class="min-w-0">
          <h1 class="text-[20px] sm:text-[24px] font-semibold tracking-tight m-0">Projects</h1>
          <div class="text-text-secondary text-[13px] sm:text-[13.5px] mt-1">
            Browse construction projects across the UK. Filter by area to focus on a specific region.
          </div>
        </div>
        <div class="flex gap-2 items-center">
          <button type="button"
                  class="gl-btn w-full sm:w-auto justify-center"
                  ng-disabled="$ctrl.facade.items.length === 0"
                  ng-click="$ctrl.exportCsv()">
            <gl-icon name="'download'" size="15"></gl-icon>Export Excel
          </button>
        </div>
      </div>

      <div class="gl-card">
        <gl-error-banner ng-if="$ctrl.facade.error"
                         message="$ctrl.facade.error"
                         on-retry="$ctrl.retry()"></gl-error-banner>

        <gl-projects-filters value="$ctrl.filters"
                             areas="$ctrl.areaOptionsCache"
                             loading="$ctrl.facade.loading"
                             result-count="$ctrl.facade.meta.total"
                             on-filter-change="$ctrl.onFilterChange($event)"
                             on-clear="$ctrl.clearOne($event)"
                             on-clear-all="$ctrl.clearAll()"></gl-projects-filters>

        <gl-projects-table rows="$ctrl.facade.items"
                           loading="$ctrl.facade.loading"></gl-projects-table>

        <gl-pagination total="$ctrl.facade.meta.total"
                       page="$ctrl.page"
                       page-size="$ctrl.pageSize"
                       on-page-change="$ctrl.setPage($event)"
                       on-page-size-change="$ctrl.onPageSize($event)"></gl-pagination>
      </div>
    </div>
  `,
  controller: [
    '$scope', '$location', '$timeout', 'ProjectsFacade', 'AreasFacade',
    'APP_CONFIG', 'DownloadService',
    function ($scope, $location, $timeout, ProjectsFacade, AreasFacade, APP_CONFIG, DownloadService) {
      const self = this;
      self.facade = ProjectsFacade;

      const search = $location.search() || {};
      self.filters = {
        area: search.area || 'all',
        keyword: search.keyword || '',
      };
      self.debouncedKeyword = self.filters.keyword;
      self.page = 1;
      self.pageSize = APP_CONFIG.defaultPageSize || 10;

      let keywordTimer = null;
      self.areaOptionsCache = [];
      let lastAreasRef = null;

      self.$onInit = function () {
        AreasFacade.ensureLoaded();
        self.loadList();
      };

      self.$doCheck = function () {
        const items = AreasFacade.items;
        if (items !== lastAreasRef) {
          lastAreasRef = items;
          self.areaOptionsCache = (items || []).map((a) => a.name).slice().sort();
        }
      };

      self.$onDestroy = function () {
        if (keywordTimer) { $timeout.cancel(keywordTimer); keywordTimer = null; }
      };

      self.loadList = function () {
        const area = self.filters.area;
        const keyword = (self.debouncedKeyword || '').trim();
        ProjectsFacade.load({
          page: self.page,
          perPage: self.pageSize,
          area: area === 'all' ? undefined : area,
          keyword: keyword || undefined,
        });
      };

      self.onFilterChange = function (e) {
        if (e.key === 'keyword') {
          self.filters = Object.assign({}, self.filters, { keyword: e.value });
          if (keywordTimer) $timeout.cancel(keywordTimer);
          keywordTimer = $timeout(() => {
            self.debouncedKeyword = (e.value || '').trim();
            self.page = 1;
            self.syncUrl();
            self.loadList();
          }, KEYWORD_DEBOUNCE_MS);
        } else {
          self.filters = Object.assign({}, self.filters, { area: e.value });
          self.page = 1;
          self.syncUrl();
          self.loadList();
        }
      };

      self.clearOne = function (key) {
        if (key === 'keyword') {
          if (keywordTimer) { $timeout.cancel(keywordTimer); keywordTimer = null; }
          self.filters = Object.assign({}, self.filters, { keyword: '' });
          self.debouncedKeyword = '';
        } else {
          self.filters = Object.assign({}, self.filters, { area: 'all' });
        }
        self.page = 1;
        self.syncUrl();
        self.loadList();
      };

      self.clearAll = function () {
        if (keywordTimer) { $timeout.cancel(keywordTimer); keywordTimer = null; }
        self.filters = { area: 'all', keyword: '' };
        self.debouncedKeyword = '';
        self.page = 1;
        $location.search({});
        self.loadList();
      };

      self.retry = function () { ProjectsFacade.retry(); };

      self.setPage = function (n) {
        self.page = n;
        self.loadList();
      };

      self.onPageSize = function (n) {
        self.pageSize = n;
        self.page = 1;
        self.loadList();
      };

      self.exportCsv = function () {
        const area = self.filters.area;
        DownloadService.downloadBlob(
          APP_CONFIG.apiBaseUrl + '/projects/export',
          'projects-filtered.xlsx',
          {
            area: area === 'all' ? undefined : area,
            keyword: self.debouncedKeyword,
          },
        );
      };

      self.syncUrl = function () {
        const area = self.filters.area;
        const keyword = (self.filters.keyword || '').trim();
        $location.search({
          area: area === 'all' ? null : area,
          keyword: keyword || null,
        }).replace();
      };
    },
  ],
};
