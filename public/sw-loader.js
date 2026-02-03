// SW Loader for Cross-Domain PWA
// Allows importing an external Service Worker script while keeping the local scope
importScripts(new URLSearchParams(location.search).get('url'));
