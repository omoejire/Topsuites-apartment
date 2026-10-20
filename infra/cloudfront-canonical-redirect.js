// CloudFront Function (runtime: cloudfront-js-2.0), event type: Viewer request.
// NOT deployed automatically. Attach it to the default (*) behaviour of the
// distribution(s) that serve www.topsuites.org and topsuites.org.
//
// - https://topsuites.org/<path>          -> 301 https://www.topsuites.org/<path>
// - https://www.topsuites.org/index.html  -> 301 https://www.topsuites.org/
// - https://www.topsuites.org/about/      -> 301 https://www.topsuites.org/about (known routes only)
// - https://www.topsuites.org/about       -> served from /about/index.html (internal rewrite, URL unchanged)
// Query strings are preserved on redirects. All other requests pass through unchanged.
// Tested by infra/cloudfront-canonical-redirect.test.mjs (run: node --test infra/cloudfront-canonical-redirect.test.mjs).

var CANONICAL_HOST = 'www.topsuites.org';

// Keep in sync with AppRoute in types.ts and public/sitemap.xml.
var ROUTES = ['/apartments', '/about', '/partners', '/contact', '/booking', '/nysc-accommodation-abeokuta'];

function buildQuery(qs) {
  var parts = [];
  for (var key in qs) {
    var entry = qs[key];
    var values = entry.multiValue ? entry.multiValue : [entry];
    for (var i = 0; i < values.length; i++) {
      parts.push(values[i].value === '' ? key : key + '=' + values[i].value);
    }
  }
  return parts.length ? '?' + parts.join('&') : '';
}

function redirect(location) {
  return {
    statusCode: 301,
    statusDescription: 'Moved Permanently',
    headers: { location: { value: location } }
  };
}

function handler(event) {
  var request = event.request;
  var host = request.headers.host ? request.headers.host.value.toLowerCase() : '';
  var uri = request.uri;

  if (uri === '/index.html') {
    uri = '/';
  } else if (uri.length > 1 && uri.charAt(uri.length - 1) === '/' && ROUTES.indexOf(uri.slice(0, -1)) !== -1) {
    uri = uri.slice(0, -1);
  }

  if (host !== CANONICAL_HOST || uri !== request.uri) {
    return redirect('https://' + CANONICAL_HOST + uri + buildQuery(request.querystring));
  }

  if (ROUTES.indexOf(uri) !== -1) {
    request.uri = uri + '/index.html';
  }

  return request;
}
