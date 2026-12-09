import { defineConfig } from 'vite';
import { pagePath } from './src/routes.js';

const normalizePages = (req, res, next) => {
  const [pathname, query] = (req.url ?? '/').split(/\?(.*)/s);
  const route = pagePath(pathname);
  if (route && route !== pathname) {
    res.writeHead(308, { Location: `${route}${query === undefined ? '' : `?${query}`}` });
    res.end();
    return;
  }
  next();
};

export default defineConfig({
  appType: 'mpa',
  plugins: [{
    name: 'render-react-in-dev',
    configureServer(server) {
      server.middlewares.use(normalizePages);
      server.middlewares.use((req, _res, next) => {
        const route = pagePath(req.url?.split('?')[0] ?? '/');
        if (route && route !== '/') req.url = '/index.html';
        next();
      });
    },
    configurePreviewServer(server) {
      server.middlewares.use(normalizePages);
    },
    async transformIndexHtml(html, { server, originalUrl }) {
      if (!server) return html;
      const { renderPage } = await server.ssrLoadModule('/src/page.jsx');
      const route = pagePath(originalUrl?.split('?')[0] ?? '/') ?? '/';
      return renderPage(html, '', route);
    },
  }],
});
