const SEARCH_DEBOUNCE_MS = 300;

export const glCompaniesShell = {
  template: `
    <div class="max-w-[1480px] w-full mx-auto p-4 sm:p-6 lg:p-7">
      <div class="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 sm:gap-5 mb-5 sm:mb-6">
        <div class="min-w-0">
          <h1 class="text-[20px] sm:text-[24px] font-semibold tracking-tight m-0">Companies</h1>
          <div class="text-text-secondary text-[13px] sm:text-[13.5px] mt-1">
            Construction companies you're tracking, ordered by total project value.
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

        <div class="flex items-center gap-2.5 px-4 sm:px-5 py-3.5 flex-wrap border-b" style="border-color: var(--divider)">
          <gl-search-field placeholder="'Search companies…'"
                           value="$ctrl.search"
                           on-value-change="$ctrl.onSearch($event)"></gl-search-field>
          <div class="ml-auto text-[12.5px] text-text-tertiary gl-num">
            <span ng-if="$ctrl.facade.loading">Loading companies…</span>
            <span ng-if="!$ctrl.facade.loading">
              <strong class="text-text font-semibold">{{ $ctrl.facade.total }}</strong>
              {{ $ctrl.facade.total === 1 ? 'company' : 'companies' }}
            </span>
          </div>
        </div>

        <gl-companies-table rows="$ctrl.facade.items"></gl-companies-table>

        <gl-pagination total="$ctrl.facade.total"
                       page="$ctrl.page"
                       page-size="$ctrl.pageSize"
                       on-page-change="$ctrl.setPage($event)"
                       on-page-size-change="$ctrl.onPageSize($event)"></gl-pagination>
      </div>
    </div>
  `,
  controller: [
    '$timeout', 'CompaniesFacade', 'APP_CONFIG', 'DownloadService',
    function ($timeout, CompaniesFacade, APP_CONFIG, DownloadService) {
      const self = this;
      self.facade = CompaniesFacade;
      self.search = '';
      self.debouncedSearch = '';
      self.page = 1;
      self.pageSize = APP_CONFIG.defaultPageSize || 10;

      let searchTimer = null;

      self.$onInit = function () { self.load(); };
      self.$onDestroy = function () {
        if (searchTimer) { $timeout.cancel(searchTimer); searchTimer = null; }
      };

      self.load = function () {
        CompaniesFacade.load({
          page: self.page,
          perPage: self.pageSize,
          name: self.debouncedSearch,
        });
      };

      self.onSearch = function (v) {
        self.search = v;
        if (searchTimer) $timeout.cancel(searchTimer);
        searchTimer = $timeout(() => {
          self.debouncedSearch = v || '';
          self.page = 1;
          self.load();
        }, SEARCH_DEBOUNCE_MS);
      };

      self.setPage = function (n) {
        self.page = n;
        self.load();
      };

      self.onPageSize = function (n) {
        self.pageSize = n;
        self.page = 1;
        self.load();
      };

      self.retry = function () { self.load(); };

      self.exportCsv = function () {
        DownloadService.downloadBlob(
          APP_CONFIG.apiBaseUrl + '/companies/export',
          'companies-filtered.xlsx',
          { name: self.debouncedSearch },
        );
      };
    },
  ],
};
