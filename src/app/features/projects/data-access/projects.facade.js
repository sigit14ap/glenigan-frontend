import { toProjects, toPageMeta } from './projects.mapper.js';

const INITIAL_META = { page: 1, perPage: 10, total: 0, totalPages: 1 };

export const ProjectsFacade = ['ProjectsApi', function (ProjectsApi) {
  const state = {
    items: [],
    meta: Object.assign({}, INITIAL_META),
    loading: false,
    error: null,
    lastQuery: null,
  };
  let reqId = 0;

  function isWrapped(res) {
    return res && !Array.isArray(res) && 'data' in res && 'meta' in res;
  }

  function mapResponse(res, query) {
    if (isWrapped(res)) {
      return { items: toProjects(res.data), meta: toPageMeta(res.meta) };
    }
    const page = (query && query.page) || INITIAL_META.page;
    const perPage = (query && query.perPage) || INITIAL_META.perPage;
    const arr = res || [];
    return {
      items: toProjects(arr),
      meta: {
        page,
        perPage,
        total: arr.length,
        totalPages: Math.max(1, Math.ceil(arr.length / perPage)),
      },
    };
  }

  return {
    get items() { return state.items; },
    get meta() { return state.meta; },
    get loading() { return state.loading; },
    get error() { return state.error; },

    load(query) {
      const q = query || {};
      state.lastQuery = q;
      state.loading = true;
      state.error = null;
      const myId = ++reqId;
      return ProjectsApi.list(q).then(
        (res) => {
          if (myId !== reqId) return;
          const m = mapResponse(res, q);
          state.items = m.items;
          state.meta = m.meta;
          state.loading = false;
        },
        (err) => {
          if (myId !== reqId) return;
          state.loading = false;
          state.error = (err && err.message) || 'Failed to load projects.';
        },
      );
    },

    retry() {
      if (state.lastQuery) this.load(state.lastQuery);
    },
  };
}];
