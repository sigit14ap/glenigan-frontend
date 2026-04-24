export const AppComponent = {
  template: `
    <div class="min-h-screen flex">
      <gl-sidebar></gl-sidebar>
      <div ng-if="$ctrl.layout.mobileNavOpen"
           class="fixed inset-0 z-30 bg-black/40 md:hidden"
           ng-click="$ctrl.layout.close()"
           aria-hidden="true"></div>
      <div class="flex-1 min-w-0 flex flex-col">
        <gl-topbar></gl-topbar>
        <main class="flex-1 min-w-0">
          <ui-view></ui-view>
        </main>
      </div>
    </div>
  `,
  controller: [
    'ThemeService', 'LayoutService',
    function (ThemeService, LayoutService) {
      this.theme = ThemeService;
      this.layout = LayoutService;
      ThemeService.init();
    },
  ],
};
