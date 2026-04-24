export const LoggerService = ['APP_CONFIG', function (APP_CONFIG) {
  return {
    debug() { if (!APP_CONFIG.production) console.debug.apply(console, arguments); },
    info() { if (!APP_CONFIG.production) console.info.apply(console, arguments); },
    warn() { console.warn.apply(console, arguments); },
    error() { console.error.apply(console, arguments); },
  };
}];
