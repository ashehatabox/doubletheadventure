// Google Analytics 4 (page views). Loaded only when GA_MEASUREMENT_ID is set, never on the kids' Play area or reader.
(function () {
  var el = document.currentScript; var id = el && el.getAttribute('data-ga');
  if (!id) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', id, { allow_google_signals: false, allow_ad_personalization_signals: false });
})();
