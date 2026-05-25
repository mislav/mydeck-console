import { mount } from 'svelte'
import App from './ui-v2/AppV2.svelte'
import { applyTheme, getTheme, setupSystemThemeListener } from './lib/theme.js'

// Readeck (per RFC 8252) only accepts loopback IPs for HTTP redirect URIs —
// "localhost" is rejected. Redirect early so the entire OAuth flow, including
// sessionStorage, runs under the 127.0.0.1 origin. replace() keeps localhost
// out of browser history. HTTPS and non-localhost hosts are unaffected.
if (window.location.protocol === 'http:' && window.location.hostname === 'localhost') {
  window.location.replace(window.location.href.replace('//localhost', '//127.0.0.1'));
} else {
  // Apply the persisted theme before mount so there's no light→dark flash.
  applyTheme(getTheme())
  setupSystemThemeListener()

  mount(App, {
    target: document.getElementById('app'),
  })
}
