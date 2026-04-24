const toArea = (dto) => ({
  name: dto.area,
  projectCount: dto.total_project,
  totalValueGbp: dto.total_value,
});

export const AreasFacade = ['AreasApi', function (AreasApi) {
  const state = { items: [], loading: false, error: null, loaded: false };
  let reqId = 0;

  return {
    get items() { return state.items; },
    get loading() { return state.loading; },
    get error() { return state.error; },
    get loaded() { return state.loaded; },

    ensureLoaded() {
      if (state.loaded || state.loading) return;
      this.load();
    },

    load() {
      state.loading = true;
      state.error = null;
      const myId = ++reqId;
      return AreasApi.list().then(
        (res) => {
          if (myId !== reqId) return;
          state.items = (res.data || []).map(toArea);
          state.loading = false;
          state.loaded = true;
        },
        (err) => {
          if (myId !== reqId) return;
          state.loading = false;
          state.error = (err && err.message) || 'Failed to load areas.';
        },
      );
    },
  };
}];
