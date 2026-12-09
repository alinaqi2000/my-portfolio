import React from 'react'
import Head from 'next/head'
import { NextSeo } from 'next-seo'
import { siteMetaData } from '../theme.config'

const SITE = siteMetaData.siteUrl

/**
 * Person schema — the single most important structured-data block for a
 * personal portfolio. Tells Google (and LLM crawlers) who this site is about,
 * what they do, and where else they exist online.
 */
const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': `${SITE}/#person`,
  name: 'Ali Naqi Al-Musawi',
  alternateName: 'Ali Naqi',
  url: SITE,
  image: `${SITE}/about4.jpg`,
  email: 'mailto:alinaqi2000@gmail.com',
  telephone: '+923061561246',
  jobTitle: 'Software & AI Engineer',
  description:
    'Software engineer with 8+ years of experience building web and mobile platforms, focused on AI engineering: RAG pipelines, vector databases, and LLM-powered applications.',
  knowsAbout: [
    'Artificial Intelligence',
    'Large Language Models',
    'Retrieval-Augmented Generation',
    'Vector Databases',
    'Semantic Search',
    'Machine Learning Engineering',
    'AI Coding Agents',
    'Claude Code',
    'Cursor',
    'OpenAI Codex',
    'Devin',
    'Agentic Workflows',
    'Full-Stack Web Development',
    'Mobile App Development',
    'PHP',
    'Laravel',
    'Python',
    'FastAPI',
    'JavaScript',
    'React',
    'Next.js',
    'Flutter',
    'PostgreSQL',
    'pgvector',
  ],
  sameAs: [
    'https://github.com/alinaqi2000',
    'https://www.linkedin.com/in/ali-naqi-al-musawi/',
    'https://x.com/AliNaqi2000',
    'https://www.instagram.com/alinaqi2000/',
  ],
}

const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE}/#website`,
  url: SITE,
  name: 'Ali Naqi Al-Musawi — Software & AI Engineer',
  description: siteMetaData.description,
  publisher: { '@id': `${SITE}/#person` },
}

const JsonLdScript = ({ data }) => (
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
)

const Seo = (props) => {
  const { seo = {}, title, description, images, pageUrl, date, tags } = props

  const metaData = {
    ...siteMetaData,
    title,
    description,
    ...seo,
  }

  const ogImageUrl = images?.[0]?.src
    ? metaData.siteUrl + images[0].src
    : `${metaData.siteUrl}/og-image.png`

  const openGraph = {
    url: pageUrl,
    title: metaData.title,
    description: metaData.description,
    images: [{ url: ogImageUrl, width: 1200, height: 630, alt: 'Ali Naqi Al-Musawi — Software & AI Engineer' }],
    site_name: metaData.siteName,
    locale: metaData.locale,
  }

  // Article schema for posts/project write-ups — dated content pages.
  const isArticle = Boolean(date)
  const articleJsonLd = isArticle
    ? {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: title,
        description: metaData.description,
        datePublished: date,
        dateModified: date,
        mainEntityOfPage: pageUrl,
        author: { '@id': `${SITE}/#person` },
        publisher: { '@id': `${SITE}/#person` },
        ...(ogImageUrl ? { image: ogImageUrl } : {}),
        ...(tags?.length ? { keywords: tags.join(', ') } : {}),
      }
    : null

  // Breadcrumbs — helps Google understand site structure.
  const pathParts = (pageUrl || '').replace(SITE, '').split('/').filter(Boolean)
  const breadcrumbJsonLd =
    pathParts.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Home',
              item: SITE,
            },
            ...pathParts.map((part, i) => ({
              '@type': 'ListItem',
              position: i + 2,
              name: part
                .split('-')
                .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
                .join(' '),
              item: `${SITE}/${pathParts.slice(0, i + 1).join('/')}`,
            })),
          ],
        }
      : null

  return (
    <>
      <NextSeo {...metaData} openGraph={openGraph} canonical={pageUrl} />
      <Head>
        <JsonLdScript data={personJsonLd} />
        <JsonLdScript data={websiteJsonLd} />
        {articleJsonLd && <JsonLdScript data={articleJsonLd} />}
        {breadcrumbJsonLd && <JsonLdScript data={breadcrumbJsonLd} />}
      </Head>
    </>
  )
}

export default Seo
