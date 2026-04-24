export const glTopbar = {
  template: `
    <header class="sticky top-0 z-20 bg-surface border-b border-border flex items-center gap-2 sm:gap-3.5 px-3 sm:px-5 md:px-7"
            style="height: var(--top-h)">
      <button type="button"
              class="md:hidden w-9 h-9 grid place-items-center rounded-[6px] text-text-secondary hover:bg-surface-2 hover:text-text shrink-0"
              ng-click="$ctrl.layout.toggle()"
              aria-label="Open navigation">
        <gl-icon name="'menu'" size="19"></gl-icon>
      </button>

      <div class="hidden sm:flex items-center gap-2 text-[13px] text-text-secondary min-w-0 overflow-hidden whitespace-nowrap">
        <span ng-repeat="c in $ctrl.crumbs track by $index">
          <span ng-if="$index > 0" class="text-text-muted">/</span>
          <span class="truncate"
                ng-class="{ 'text-text': $last, 'font-semibold': $last }">{{ c }}</span>
        </span>
      </div>
      <div class="sm:hidden text-[14px] font-semibold text-text truncate min-w-0">
        {{ $ctrl.currentCrumb() }}
      </div>

      <div class="flex-1"></div>

      <div class="flex items-center gap-1.5 shrink-0">
        <button type="button"
                class="w-[34px] h-[34px] grid place-items-center rounded-[6px] text-text-secondary hover:bg-surface-2 hover:text-text"
                title="{{ $ctrl.theme.theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode' }}"
                aria-label="{{ $ctrl.theme.theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode' }}"
                ng-click="$ctrl.toggle()">
          <gl-icon name="$ctrl.theme.theme === 'dark' ? 'sun' : 'moon'" size="17"></gl-icon>
        </button>
        <div class="w-8 h-8 rounded-full grid place-items-center text-white font-semibold text-[12px] ml-1 cursor-pointer"
             style="background: linear-gradient(135deg, oklch(0.65 0.10 245), oklch(0.55 0.13 285))"
             title="Jordan Ellis"
             aria-label="User menu">JE</div>
      </div>
    </header>
  `,
  controller: ['$rootScope', '$location', 'ThemeService', 'LayoutService',
    function ($rootScope, $location, ThemeService, LayoutService) {
      const self = this;
      self.theme = ThemeService;
      self.layout = LayoutService;
      self.crumbs = ['Glenigan'];

      function compute() {
        const path = $location.path() || '/';
        const segs = path.split('/').filter(Boolean);
        self.crumbs = segs.length === 0
          ? ['Glenigan']
          : ['Glenigan'].concat(segs.map((s) => s.charAt(0).toUpperCase() + s.slice(1)));
      }

      let unlisten = null;
      self.$onInit = function () {
        compute();
        unlisten = $rootScope.$on('$locationChangeSuccess', compute);
      };
      self.$onDestroy = function () {
        if (unlisten) unlisten();
      };

      self.currentCrumb = function () {
        return self.crumbs[self.crumbs.length - 1] || 'Glenigan';
      };

      self.toggle = function () { ThemeService.toggle(); };
    },
  ],
};
