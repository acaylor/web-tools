import { noop } from 'lodash';

import { init, track } from '@plausible-analytics/tracker';
import type { App } from 'vue';
import { config } from '@/config';

export interface PlausibleClient {
  trackEvent: (eventName: string) => void
}

function createPlausibleClient({
  config,
}: {
  config: {
    isTrackerEnabled: boolean
    domain: string
    apiHost: string
    trackLocalhost: boolean
  }
}): PlausibleClient {
  if (!config.isTrackerEnabled) {
    return { trackEvent: noop };
  }

  init({
    // init() throws on an empty domain
    domain: config.domain || window.location.hostname,
    endpoint: `${config.apiHost}/api/event`,
    captureOnLocalhost: config.trackLocalhost,
    bindToWindow: false,
  });

  return { trackEvent: eventName => track(eventName, {}) };
}

export const plausible = {
  install: (app: App) => {
    app.provide('plausible', createPlausibleClient({ config: config.plausible }));
  },
};
