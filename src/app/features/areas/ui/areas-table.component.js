export const glAreasTable = {
  bindings: { rows: '<', onSelect: '&' },
  template: `
    <div class="overflow-x-auto">
      <table class="gl-table">
        <thead>
          <tr>
            <th>Area</th>
            <th style="text-align: right;">Projects</th>
            <th style="text-align: right;">Total value (GBP)</th>
            <th style="width: 170px;"></th>
          </tr>
        </thead>
        <tbody>
          <tr ng-if="!$ctrl.rows || $ctrl.rows.length === 0">
            <td colspan="4"><gl-empty-state title="'No areas match your search'"></gl-empty-state></td>
          </tr>
          <tr ng-repeat="a in $ctrl.rows track by a.name" class="cursor-pointer" ng-click="$ctrl.onSelect({ $event: a })">
            <td><span class="gl-area-tag font-semibold text-text text-[13px]">{{ a.name }}</span></td>
            <td class="gl-num text-text-secondary" style="text-align: right;">{{ a.projectCount }}</td>
            <td class="gl-num font-semibold" style="text-align: right;">{{ a.totalValueGbp | gbp : 'full' }}</td>
            <td>
              <button class="gl-btn-ghost h-7 px-2.5 text-[12px]"
                      ng-click="$event.stopPropagation(); $ctrl.onSelect({ $event: a })">
                View projects <gl-icon name="'arrow_right'" size="13"></gl-icon>
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  `,
};
