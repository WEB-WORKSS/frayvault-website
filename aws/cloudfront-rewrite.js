// CloudFront Function (viewer request) for an S3-hosted copy of dist/.
// Gives every route a clean URL: /product -> /product/index.html. Unknown paths are served 404.html
// via the distribution's custom error response (403/404 -> /404.html, response code 404).
function handler(event) {
  var req = event.request;
  var uri = req.uri;
  if (uri.endsWith('/')) req.uri = uri + 'index.html';
  else if (!uri.split('/').pop().includes('.')) {
    return { statusCode: 301, statusDescription: 'Moved Permanently', headers: { location: { value: uri + '/' } } };
  }
  return req;
}
