export const glProjectsFilters = {
  bindings: {
    value: '<',
    areas: '<',
    loading: '<',
    resultCount: '<',
    onFilterChange: '&',
    onClear: '&',
    onClearAll: '&',
  },
  template: `
    <div class="flex items-center gap-2.5 px-4 sm:px-5 py-3.5 flex-wrap border-b" style="border-color: var(--divider)">
      <div class="gl-field relative w-full sm:w-auto sm:min-w-[200px]">
        <gl-icon name="'pin'" size="14" class="absolute left-2.5 text-text-tertiary pointer-events-none"></gl-icon>
        <select class="gl-select pl-8 w-full"
                ng-model="$ctrl.areaModel"
                ng-change="$ctrl.changeArea()">
          <option value="all">All areas</option>
          <option ng-repeat="a in $ctrl.areas" ng-value="a">{{ a }}</option>
        </select>
      </div>

      <div class="gl-field w-full sm:flex-1 sm:min-w-[240px] sm:max-w-[380px] relative">
        <gl-icon name="'search'" size="15" class="absolute left-2.5 text-text-tertiary pointer-events-none"></gl-icon>
        <input class="gl-input w-full pl-8"
               placeholder="Search projects by name…"
               ng-model="$ctrl.keywordModel"
               ng-change="$ctrl.changeKeyword()" />
      </div>

      <span ng-if="$ctrl.value.area !== 'all'" class="gl-chip">
        {{ $ctrl.value.area }}
        <button class="opacity-70 hover:opacity-100 w-3.5 h-3.5 grid place-items-center rounded-full"
                ng-click="$ctrl.onClear({ $event: 'area' })" title="Clear area">
          <gl-icon name="'x'" size="10"></gl-icon>
        </button>
      </span>
      <button ng-if="$ctrl.hasFilters()"
              class="gl-btn-ghost h-8 px-2.5 text-[12.5px]"
              ng-click="$ctrl.onClearAll()">Clear filters</button>

      <div class="ml-auto text-[12.5px] text-text-tertiary gl-num">
        <span ng-if="$ctrl.loading">Loading projects…</span>
        <span ng-if="!$ctrl.loading">
          <strong class="text-text font-semibold">{{ $ctrl.resultCount }}</strong>
          {{ $ctrl.resultCount === 1 ? 'project' : 'projects' }}
        </span>
      </div>
    </div>
  `,
  controller: [function () {
    const self = this;
    self.$onChanges = function () {
      if (self.value) {
        self.areaModel = self.value.area;
        self.keywordModel = self.value.keyword;
      }
    };
    self.hasFilters = function () {
      return self.value && (self.value.area !== 'all' || (self.value.keyword || '').length > 0);
    };
    self.changeArea = function () {
      self.onFilterChange({ $event: { key: 'area', value: self.areaModel } });
    };
    self.changeKeyword = function () {
      self.onFilterChange({ $event: { key: 'keyword', value: self.keywordModel || '' } });
    };
  }],
};
