/** @type {import('next-sitemap').IConfig} */
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

// AI / LLM crawlers we explicitly welcome — they power the assistants
// founders use when looking for engineers.
const aiCrawlers = [
  'GPTBot', // OpenAI
  'OAI-SearchBot', // OpenAI search
  'ChatGPT-User', // OpenAI user-initiated
  'ClaudeBot', // Anthropic
  'Claude-User',
  'anthropic-ai',
  'PerplexityBot', // Perplexity
  'Google-Extended', // Gemini training
  'Applebot-Extended',
  'cohere-ai', // Cohere
  'Meta-ExternalAgent',
  'Amazonbot',
  'CCBot', // Common Crawl
]

module.exports = {
  siteUrl: SITE_URL,
  generateRobotsTxt: true,
  generateIndexSitemap: false,
  changefreq: 'weekly',
  priority: 0.7,
  exclude: ['/404', '/not-found', '/index-2', '/index-3', '/index-4'],
  robotsTxtOptions: {
    policies: [
      {
        userAgent: '*',
        allow: '/',
      },
      // Explicit welcomes for LLM crawlers — same access, clear intent.
      ...aiCrawlers.map((userAgent) => ({
        userAgent,
        allow: '/',
      })),
    ],
    additionalSitemaps: [],
  },
  transform: async (config, path) => {
    // Give key pages higher priority in the sitemap.
    let priority = 0.7
    if (path === '/') priority = 1.0
    else if (path === '/ai-engineering' || path === '/contact' || path === '/about')
      priority = 0.9
    else if (path.startsWith('/ai-engineering/')) priority = 0.8
    else if (path.startsWith('/projects')) priority = 0.8

    return {
      loc: path,
      changefreq: 'weekly',
      priority,
      lastmod: new Date().toISOString(),
    }
  },
}
