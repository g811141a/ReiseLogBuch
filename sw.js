// Offline-Speicher der App (R-1.5): der gemeinsame Teil kommt aus der festen Fassung – AD-Bean serviceworker (Designrichtlinie 11, 15).
const CACHE = 'reiselogbuch-3.68.0';
const AD_FASSUNG = '../AppDesign/fassung/5.11.0/';
importScripts(AD_FASSUNG + 'serviceworker.js');
AD.createServiceWorker({ cache: CACHE, fassung: AD_FASSUNG, files: ['./', 'index.html', 'manifest.json', 'icon-180.png', 'icon-512.png'] });
