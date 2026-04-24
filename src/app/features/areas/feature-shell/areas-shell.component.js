const SEARCH_DEBOUNCE_MS = 250;

export const glAreasShell = {
  template: `
    <div class="max-w-[1480px] w-full mx-auto p-4 sm:p-6 lg:p-7">
      <div class="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 sm:gap-5 mb-5 sm:mb-6">
        <div class="min-w-0">
          <h1 class="text-[20px] sm:text-[24px] font-semibold tracking-tight m-0">Areas</h1>
          <div class="text-text-secondary text-[13px] sm:text-[13.5px] mt-1">
            Regions with active construction work. Select an area to see its projects.
          </div>
        </div>
        <div class="flex gap-2 items-center">
          <button type="button"
                  class="gl-btn w-full sm:w-auto justify-center"
                  ng-disabled="$ctrl.filteredCache.length === 0"
                  ng-click="$ctrl.exportCsv()">
            <gl-icon name="'download'" size="15"></gl-icon>Export Excel
          </button>
        </div>
      </div>

      <div class="gl-card">
        <gl-error-banner ng-if="$ctrl.facade.error"
                         message="$ctrl.facade.error"
                         on-retry="$ctrl.retry()"></gl-error-banner>

        <div class="flex items-center gap-2.5 px-4 sm:px-5 py-3.5 flex-wrap border-b" style="border-color: var(--divider)">
          <gl-search-field placeholder="'Search areas…'"
                           value="$ctrl.search"
                           on-value-change="$ctrl.onSearch($event)"></gl-search-field>
          <div class="ml-auto text-[12.5px] text-text-tertiary gl-num">
            <span ng-if="$ctrl.facade.loading">Loading areas…</span>
            <span ng-if="!$ctrl.facade.loading">
              <strong class="text-text font-semibold">{{ $ctrl.filteredCache.length }}</strong>
              {{ $ctrl.filteredCache.length === 1 ? 'area' : 'areas' }}
            </span>
          </div>
        </div>

        <gl-areas-table rows="$ctrl.pagedCache"
                        on-select="$ctrl.onSelect($event)"></gl-areas-table>

        <gl-pagination total="$ctrl.filteredCache.length"
                       page="$ctrl.page"
                       page-size="$ctrl.pageSize"
                       on-page-change="$ctrl.setPage($event)"
                       on-page-size-change="$ctrl.setSize($event)"></gl-pagination>
      </div>
    </div>
  `,
  controller: [
    '$timeout', '$state', 'AreasFacade', 'APP_CONFIG', 'DownloadService',
    function ($timeout, $state, AreasFacade, APP_CONFIG, DownloadService) {
      const self = this;
      self.facade = AreasFacade;
      self.search = '';
      self.debouncedSearch = '';
      self.page = 1;
      self.pageSize = APP_CONFIG.defaultPageSize || 10;

      let searchTimer = null;
      self.filteredCache = [];
      self.pagedCache = [];
      let lastRef = null, lastSearch = null, lastPage = null, lastSize = null;

      self.$onInit = function () { AreasFacade.ensureLoaded(); };
      self.$onDestroy = function () {
        if (searchTimer) { $timeout.cancel(searchTimer); searchTimer = null; }
      };

      self.$doCheck = function () {
        const items = AreasFacade.items;
        const search = self.debouncedSearch;
        if (items !== lastRef || search !== lastSearch) {
          lastRef = items;
          lastSearch = search;
          const s = (search || '').toLowerCase().trim();
          const rows = items || [];
          self.filteredCache = s
            ? rows.filter((a) => a.name.toLowerCase().indexOf(s) !== -1)
            : rows.slice();
          lastPage = null;
        }
        if (self.page !== lastPage || self.pageSize !== lastSize) {
          lastPage = self.page;
          lastSize = self.pageSize;
          const from = (self.page - 1) * self.pageSize;
          self.pagedCache = self.filteredCache.slice(from, from + self.pageSize);
        }
      };

      self.onSearch = function (v) {
        self.search = v;
        if (searchTimer) $timeout.cancel(searchTimer);
        searchTimer = $timeout(() => {
          self.debouncedSearch = v || '';
          self.page = 1;
        }, SEARCH_DEBOUNCE_MS);
      };

      self.setPage = function (n) { self.page = n; };
      self.setSize = function (n) { self.pageSize = n; self.page = 1; };

      self.retry = function () { AreasFacade.load(); };

      self.onSelect = function (a) {
        $state.go('projects', { area: a.name });
      };

      self.exportCsv = function () {
        DownloadService.downloadBlob(
          APP_CONFIG.apiBaseUrl + '/areas/export',
          'areas-filtered.xlsx',
          { name: self.debouncedSearch },
        );
      };
    },
  ],
};
