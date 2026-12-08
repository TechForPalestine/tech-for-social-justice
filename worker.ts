// Cloudflare Worker entry: send www.* to the bare domain, serve the static build otherwise.

interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
}

const WWW_PREFIX = "www.";

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.hostname.startsWith(WWW_PREFIX)) {
      url.hostname = url.hostname.slice(WWW_PREFIX.length);
      return Response.redirect(url.toString(), 301);
    }

    return env.ASSETS.fetch(request);
  },
};
