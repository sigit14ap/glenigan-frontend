export const glProjectsTable = {
  bindings: { rows: '<', loading: '<' },
  template: `
    <div class="overflow-x-auto">
      <table class="gl-table">
        <thead>
          <tr>
            <th>Project</th>
            <th>Company</th>
            <th>Area</th>
            <th>Start date</th>
            <th>End date</th>
            <th style="text-align: right;">Value (GBP)</th>
          </tr>
        </thead>
        <tbody>
          <tr ng-if="!$ctrl.loading && (!$ctrl.rows || $ctrl.rows.length === 0)">
            <td colspan="6">
              <gl-empty-state title="'No projects found'" hint="'Try a different area or clear your search to see more.'"></gl-empty-state>
            </td>
          </tr>
          <tr ng-repeat="p in $ctrl.rows track by p.id">
            <td>
              <div class="flex items-center gap-3 min-w-0">
                <div class="w-[34px] h-[34px] rounded-[7px] bg-surface-2 border border-border grid place-items-center text-[13px] font-semibold text-text-secondary shrink-0">
                  {{ p.initials }}
                </div>
                <div class="flex flex-col min-w-0 gap-0.5">
                  <div class="font-semibold text-text leading-tight">{{ p.name }}</div>
                  <div class="font-mono text-[11px] text-text-tertiary">Ref {{ p.id }}</div>
                </div>
              </div>
            </td>
            <td class="text-text-secondary">{{ p.companyName }}</td>
            <td>
              <div class="flex gap-1 flex-wrap">
                <span ng-repeat="a in p.areas track by a" class="gl-area-tag">{{ a }}</span>
              </div>
            </td>
            <td class="text-text-secondary gl-num">{{ p.start | projectDate }}</td>
            <td class="text-text-secondary gl-num">{{ p.end | projectDate }}</td>
            <td class="gl-num font-semibold" style="text-align: right;">{{ p.valueGbp | gbp : 'full' }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  `,
};
