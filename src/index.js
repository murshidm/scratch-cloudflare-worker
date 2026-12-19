export default {
  async fetch(request) {
    const { pathname } = new URL(request.url);
    if (pathname === '/') {
      return new Response('Hello from scratch Cloudflare Worker!');
    }
    if (pathname === '/health') {
      return Response.json({ status: 'ok' });
    }
    return new Response('Not found', { status: 404 });
  },
};
