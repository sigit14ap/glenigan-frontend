const PATHS = {
  projects:   '<path d="M3 7h18M3 12h18M3 17h18"/>',
  companies:  '<path d="M3 21V7l9-4 9 4v14"/><path d="M9 21v-6h6v6"/>',
  pin:        '<path d="M12 22s7-7.58 7-13a7 7 0 1 0-14 0c0 5.42 7 13 7 13z"/><circle cx="12" cy="9" r="2.5"/>',
  search:     '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  download:   '<path d="M12 3v12m0 0 4-4m-4 4-4-4M5 21h14"/>',
  chevron_l:  '<path d="m15 6-6 6 6 6"/>',
  chevron_r:  '<path d="m9 6 6 6-6 6"/>',
  arrow_up:   '<path d="M12 19V5m0 0-6 6m6-6 6 6"/>',
  arrow_down: '<path d="M12 5v14m0 0-6-6m6 6 6-6"/>',
  arrow_right:'<path d="M5 12h14m0 0-6-6m6 6-6 6"/>',
  sort:       '<path d="M8 9l4-4 4 4M8 15l4 4 4-4"/>',
  x:          '<path d="M6 6l12 12M18 6 6 18"/>',
  moon:       '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
  sun:        '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4 12H2M22 12h-2M5 5l1.5 1.5M17.5 17.5 19 19M5 19l1.5-1.5M17.5 6.5 19 5"/>',
  building:   '<path d="M4 21V7l8-4 8 4v14"/><path d="M8 10h2M14 10h2M8 14h2M14 14h2M8 18h2M14 18h2"/>',
  menu:       '<path d="M4 7h16M4 12h16M4 17h16"/>',
};

export const glIcon = {
  bindings: { name: '<', size: '<' },
  template: `
    <svg ng-attr-width="{{ $ctrl.sz() }}" ng-attr-height="{{ $ctrl.sz() }}"
         viewBox="0 0 24 24" fill="none" stroke="currentColor"
         stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"
         ng-bind-html="$ctrl.html"></svg>
  `,
  controller: ['$sce', function ($sce) {
    const self = this;
    self.sz = function () { return self.size || 16; };
    self.$onChanges = function () {
      self.html = $sce.trustAsHtml(PATHS[self.name] || '');
    };
  }],
};
