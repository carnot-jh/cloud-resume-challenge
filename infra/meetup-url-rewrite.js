// Public page URLs omit .html; S3 object names stay unchanged.
function handler(event) {
    var request = event.request;
    var uri = request.uri;
    var target = null;

    if (uri === '/index.html' || uri === '/index') {
        target = '/';
    } else if (uri === '/meteor-night.html' || uri === '/meteor-night') {
        target = '/meetup';
    } else if (uri.length > 1 && uri.endsWith('/')) {
        target = uri.slice(0, -1);
    } else if (uri.endsWith('.html')) {
        target = uri.slice(0, -5);
    }

    if (target !== null) {
        // Keep redirects on this host, including requests with repeated slashes.
        target = '/' + target.replace(/^\/+/, '');
        var pairs = [];
        var query = request.querystring || {};
        Object.keys(query).forEach(function (key) {
            var values = query[key].multiValue || [query[key]];
            values.forEach(function (item) {
                pairs.push(key + '=' + item.value);
            });
        });
        return {
            statusCode: 301,
            statusDescription: 'Moved Permanently',
            headers: {
                location: { value: target + (pairs.length ? '?' + pairs.join('&') : '') }
            }
        };
    }

    if (uri === '/meetup') {
        request.uri = '/meteor-night.html';
    } else if (uri === '/') {
        request.uri = '/index.html';
    } else if (uri.substring(uri.lastIndexOf('/') + 1).indexOf('.') === -1) {
        request.uri += '.html';
    }
    return request;
}
