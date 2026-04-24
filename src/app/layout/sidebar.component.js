const ITEMS = [
  { id: 'projects',  label: 'Projects',  icon: 'projects',  state: 'projects' },
  { id: 'companies', label: 'Companies', icon: 'companies', state: 'companies' },
  { id: 'areas',     label: 'Areas',     icon: 'pin',       state: 'areas' },
];

export const glSidebar = {
  template: `
    <aside
      class="bg-surface border-r border-border flex flex-col overflow-y-auto
             fixed inset-y-0 left-0 z-40 w-[260px] px-3.5 py-5
             transform transition-transform duration-200 ease-out
             md:sticky md:top-0 md:h-screen md:w-[240px] md:translate-x-0 md:z-0"
      ng-class="$ctrl.layout.mobileNavOpen ? 'translate-x-0' : '-translate-x-full'">
      <div class="flex items-center gap-2.5 px-2 pb-[22px]">
        <div class="w-7 h-7 rounded-[7px] bg-text text-surface grid place-items-center font-bold text-[13px]">G</div>
        <div class="flex-1 min-w-0">
          <div class="font-semibold text-[14px]">Glenigan</div>
          <div class="text-[11px] text-text-tertiary tracking-wider">Intelligence</div>
        </div>
        <button type="button"
                class="md:hidden w-8 h-8 grid place-items-center rounded-md text-text-secondary hover:bg-surface-2"
                ng-click="$ctrl.layout.close()"
                aria-label="Close navigation">
          <gl-icon name="'x'" size="18"></gl-icon>
        </button>
      </div>

      <nav class="flex flex-col gap-px mb-4">
        <div class="text-[10.5px] font-semibold tracking-[0.08em] text-text-tertiary uppercase px-2.5 pt-1.5 pb-2">
          Workspace
        </div>
        <a ng-repeat="it in $ctrl.items"
           ui-sref="{{ it.state }}"
           ui-sref-active="active"
           class="nav-item"
           ng-click="$ctrl.layout.close()">
          <gl-icon name="it.icon" size="17" class="opacity-85 shrink-0"></gl-icon>
          <span>{{ it.label }}</span>
        </a>
      </nav>

      <div class="mt-auto pt-3.5 px-2.5 border-t text-[12px] text-text-tertiary flex flex-col gap-1"
           style="border-color: var(--divider)">
        <span>Up to date · Apr 22</span>
      </div>
    </aside>
  `,
  controller: ['LayoutService', function (LayoutService) {
    this.items = ITEMS;
    this.layout = LayoutService;
  }],
};
