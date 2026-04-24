export const glCompaniesTable = {
  bindings: { rows: '<' },
  template: `
    <div class="overflow-x-auto">
      <table class="gl-table">
        <thead>
          <tr>
            <th>Company</th>
            <th style="text-align: right;">Active projects</th>
            <th style="text-align: right;">Total value (GBP)</th>
          </tr>
        </thead>
        <tbody>
          <tr ng-if="!$ctrl.rows || $ctrl.rows.length === 0">
            <td colspan="3"><gl-empty-state title="'No companies match your search'"></gl-empty-state></td>
          </tr>
          <tr ng-repeat="c in $ctrl.rows track by c.id">
            <td><span class="font-semibold text-text">{{ c.name }}</span></td>
            <td class="gl-num text-text-secondary" style="text-align: right;">{{ c.projectCount == null ? '—' : c.projectCount }}</td>
            <td class="gl-num font-semibold" style="text-align: right;">{{ c.totalValueGbp == null ? '—' : (c.totalValueGbp | gbp : 'full') }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  `,
};
