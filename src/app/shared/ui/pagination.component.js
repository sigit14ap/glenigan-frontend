export const glPagination = {
  bindings: {
    total: '<',
    page: '<',
    pageSize: '<',
    onPageChange: '&',
    onPageSizeChange: '&',
  },
  template: `
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 px-4 sm:px-5 py-3 border-t text-[12.5px] text-text-secondary"
         style="border-color: var(--divider)">
      <div class="flex flex-wrap items-center gap-x-3.5 gap-y-2">
        <span>Showing <strong class="text-text font-semibold">{{ $ctrl.from() }}–{{ $ctrl.to() }}</strong> of {{ $ctrl.total }}</span>
        <div class="flex items-center gap-1.5 text-text-tertiary">
          <span class="hidden sm:inline">Rows per page</span>
          <span class="sm:hidden">Per page</span>
          <select class="gl-select h-7 py-0 pl-2.5 pr-6 text-[12.5px] w-[70px]"
                  ng-model="$ctrl.selectedSize"
                  ng-change="$ctrl.sizeChanged()">
            <option ng-repeat="opt in $ctrl.pageSizeOptions" ng-value="opt">{{ opt }}</option>
          </select>
        </div>
      </div>
      <div class="flex gap-0.5 self-end sm:self-auto">
        <button class="w-[30px] h-[30px] rounded-[5px] text-text-secondary hover:bg-surface-2 hover:text-text disabled:opacity-40"
                ng-disabled="$ctrl.page === 1"
                ng-click="$ctrl.go($ctrl.page - 1)"
                aria-label="Previous page">
          <gl-icon name="'chevron_l'" size="14"></gl-icon>
        </button>
        <span ng-repeat="tok in $ctrl.tokensCache track by $index">
          <span ng-if="tok === 'ellipsis'" class="px-1.5 text-text-tertiary">…</span>
          <button ng-if="tok !== 'ellipsis'"
                  class="w-[30px] h-[30px] rounded-[5px] text-[12.5px] font-medium"
                  ng-class="tok === $ctrl.page ? 'bg-text text-surface' : 'text-text-secondary hover:bg-surface-2'"
                  ng-click="$ctrl.go(tok)">{{ tok }}</button>
        </span>
        <button class="w-[30px] h-[30px] rounded-[5px] text-text-secondary hover:bg-surface-2 hover:text-text disabled:opacity-40"
                ng-disabled="$ctrl.page === $ctrl.totalPagesCache"
                ng-click="$ctrl.go($ctrl.page + 1)"
                aria-label="Next page">
          <gl-icon name="'chevron_r'" size="14"></gl-icon>
        </button>
      </div>
    </div>
  `,
  controller: [function () {
    const self = this;
    self.pageSizeOptions = [10, 25, 50, 100];

    self.tokensCache = [];
    self.totalPagesCache = 1;

    self.$onChanges = function () {
      self.selectedSize = self.pageSize;
      recompute();
    };

    function recompute() {
      const total = Math.max(1, Math.ceil((self.total || 0) / (self.pageSize || 1)));
      self.totalPagesCache = total;
      const page = self.page;
      if (total <= 7) {
        const arr = [];
        for (let i = 1; i <= total; i++) arr.push(i);
        self.tokensCache = arr;
        return;
      }
      const out = [1];
      if (page > 3) out.push('ellipsis');
      for (let i = Math.max(2, page - 1); i <= Math.min(total - 1, page + 1); i++) out.push(i);
      if (page < total - 2) out.push('ellipsis');
      out.push(total);
      self.tokensCache = out;
    }

    self.from = function () {
      return self.total === 0 ? 0 : (self.page - 1) * self.pageSize + 1;
    };
    self.to = function () {
      return Math.min(self.total, self.page * self.pageSize);
    };
    self.go = function (n) {
      const clamped = Math.min(self.totalPagesCache, Math.max(1, n));
      if (clamped !== self.page) self.onPageChange({ $event: clamped });
    };
    self.sizeChanged = function () {
      self.onPageSizeChange({ $event: Number(self.selectedSize) });
    };
  }],
};
