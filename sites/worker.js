// Static SPA host: serve the built files, and fall back to index.html for
// client-side routes such as /tools/cryptography/hash-generator.
export default {
  async fetch(request, env) {
    const response = await env.ASSETS.fetch(request)

    if (response.status === 404 && request.method === 'GET') {
      const url = new URL(request.url)
      const looksLikeFile = /\.[a-z0-9]+$/i.test(url.pathname)
      if (!looksLikeFile) {
        const indexUrl = new URL('/index.html', url)
        return env.ASSETS.fetch(new Request(indexUrl, request))
      }
    }

    return response
  },
}
