// Worker bridge for the sap.ui.geomap (MapLibre) CSP worker.
// The library passes the worker script URL via the "?worker=" query parameter.
// Only the MapLibre CSP worker shipped with the UI5 library is accepted - from this app's
// own origin (e.g. "ui5 serve") or from an official UI5 CDN. Anything else is rejected.
// Static alternative, if the UI5 origin is known up front:
// importScripts("<SAPUI5-DOMAIN>/resources/sap/ui/geomap/thirdparty/maplibre-gl-csp-worker.js?commonjs-es-import");
(function () {
	"use strict";

	var ALLOWED_ORIGINS = [
		self.location.origin,
		"https://sdk.openui5.org",
		"https://ui5.sap.com"
	];
	// Optional "/<version>" (or other path) segments before "/resources", then the fixed worker path.
	var ALLOWED_PATH = /^(\/[A-Za-z0-9._-]+)*\/resources\/sap\/ui\/geomap\/thirdparty\/maplibre-gl-csp-worker\.js$/;

	var sRequested = new URLSearchParams(self.location.search).get("worker");
	var oUrl;
	try {
		oUrl = new URL(sRequested, self.location.href);
	} catch (e) {
		throw new Error("Geomap worker bridge: invalid worker URL");
	}

	if ((oUrl.protocol !== "https:" && oUrl.origin !== self.location.origin)
		|| ALLOWED_ORIGINS.indexOf(oUrl.origin) === -1
		|| oUrl.username || oUrl.password
		|| !ALLOWED_PATH.test(oUrl.pathname)) {
		throw new Error("Geomap worker bridge: worker URL not allowed: " + oUrl.origin + oUrl.pathname);
	}

	importScripts(oUrl.href);
})();
