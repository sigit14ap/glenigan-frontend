export const LayoutService = [function () {
  const state = { mobileNavOpen: false };
  return {
    get mobileNavOpen() { return state.mobileNavOpen; },
    open() { state.mobileNavOpen = true; },
    close() { state.mobileNavOpen = false; },
    toggle() { state.mobileNavOpen = !state.mobileNavOpen; },
  };
}];
