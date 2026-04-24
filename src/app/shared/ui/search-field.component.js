export const glSearchField = {
  bindings: {
    value: '<',
    placeholder: '<',
    onValueChange: '&',
  },
  template: `
    <div class="gl-field flex-1 min-w-[240px] max-w-[380px] relative">
      <gl-icon name="'search'" size="15" class="absolute left-2.5 text-text-tertiary pointer-events-none"></gl-icon>
      <input class="gl-input w-full pl-8"
             placeholder="{{ $ctrl.placeholder || 'Search…' }}"
             ng-model="$ctrl.inner"
             ng-change="$ctrl.changed()" />
    </div>
  `,
  controller: [function () {
    const self = this;
    self.$onChanges = function () { self.inner = self.value || ''; };
    self.changed = function () { self.onValueChange({ $event: self.inner }); };
  }],
};
