import { defineConfig } from 'vite'

export default defineConfig({
  // Direct visits to the old WordPress URLs keep their fragment after the redirect.
  plugins: [{
    name: 'legacy-section-redirects',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const section = redirects[new URL(req.url, 'http://localhost').pathname]
        if (!section) return next()
        res.statusCode = 302
        res.setHeader('Location', `/#${section}`)
        res.end()
      })
    },
    configurePreviewServer(server) {
      server.middlewares.use((req, res, next) => {
        const section = redirects[new URL(req.url, 'http://localhost').pathname]
        if (!section) return next()
        res.statusCode = 302
        res.setHeader('Location', `/#${section}`)
        res.end()
      })
    },
  }],
})

const redirects = {
  '/about/': 'hakkimizda',
  '/about': 'hakkimizda',
  '/services/': 'hizmetler',
  '/services': 'hizmetler',
  '/contact/': 'iletisim',
  '/contact': 'iletisim',
  '/elektrik-cozumleri/': 'elektrik-sistemleri',
  '/elektrik-cozumleri': 'elektrik-sistemleri',
}
