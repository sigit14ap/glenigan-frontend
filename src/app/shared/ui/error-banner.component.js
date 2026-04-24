export const glErrorBanner = {
  bindings: { message: '<', onRetry: '&' },
  template: `
    <div role="alert"
         class="flex items-start gap-3 px-4 sm:px-5 py-3 border-b text-[13px]"
         style="border-color: var(--divider); background: color-mix(in srgb, var(--danger, #d33) 8%, transparent);">
      <gl-icon name="'x'" size="14" class="mt-0.5 shrink-0"></gl-icon>
      <div class="flex-1 min-w-0">{{ $ctrl.message }}</div>
      <button type="button" class="gl-btn-ghost h-7 px-2.5 text-[12.5px]" ng-click="$ctrl.onRetry()">Retry</button>
    </div>
  `,
};
