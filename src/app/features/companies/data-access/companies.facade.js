import { toCompanies } from './companies.mapper.js';

export const CompaniesFacade = ['CompaniesApi', function (CompaniesApi) {
  const state = {
    items: [],
    total: 0,
    page: 1,
    perPage: 10,
    loading: false,
    error: null,
    loaded: false,
  };
  let reqId = 0;

  return {
    get items() { return state.items; },
    get total() { return state.total; },
    get page() { return state.page; },
    get perPage() { return state.perPage; },
    get loading() { return state.loading; },
    get error() { return state.error; },
    get loaded() { return state.loaded; },

    load(query) {
      const q = query || {};
      state.loading = true;
      state.error = null;
      const myId = ++reqId;
      return CompaniesApi.list(q).then(
        (res) => {
          if (myId !== reqId) return;
          state.items = toCompanies(res.data);
          state.total = res.meta.total;
          state.page = res.meta.page;
          state.perPage = res.meta.per_page;
          state.loading = false;
          state.loaded = true;
        },
        (err) => {
          if (myId !== reqId) return;
          state.loading = false;
          state.error = (err && err.message) || 'Failed to load companies.';
        },
      );
    },
  };
}];
