function handler(event) {
    var request = event.request;

    if (request.uri === '/index.html') {
        return {
            statusCode: 301,
            statusDescription: 'Moved Permanently',
            headers: {
                location: { value: '/' }
            }
        };
    }

    if (request.uri === '/meetup') {
        request.uri = '/meteor-night.html';
    }

    return request;
}