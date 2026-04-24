export const glEmptyState = {
  bindings: { title: '<', hint: '<' },
  template: `
    <div class="text-center py-12 px-5 text-text-tertiary">
      <div class="text-[13.5px] font-medium text-text-secondary">{{ $ctrl.title }}</div>
      <div ng-if="$ctrl.hint" class="text-[12.5px] mt-1">{{ $ctrl.hint }}</div>
    </div>
  `,
};
