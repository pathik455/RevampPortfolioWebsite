import fs from 'node:fs'
import Head from 'next/head'
import Script from 'next/script'
import { useState } from 'react'

export function getStaticProps() {
  // Share the portfolio markup with the standalone preview.
  const html = fs.readFileSync('index.html', 'utf8')
  const content = html.split('<body class="dark-theme">')[1].split('<script')[0]
  return { props: { content } }
}

export default function Portfolio({ content }) {
  const [ready, setReady] = useState(false)
  return <>
    <Head>
      <title>Pathik Shah | AI Engineering &amp; Data Systems</title>
      <meta name="description" content="Pathik Shah is a software engineer focused on AI engineering, with production experience in data ingestion, observability, and automation." />
      <link rel="stylesheet" href="/assets/css/line.css" />
      <link rel="stylesheet" href="/assets/css/swiper-bundle.min.css" />
      <link rel="stylesheet" href="/assets/css/styles.css" />
      <link rel="stylesheet" href="/assets/css/studio.css" />
    </Head>
    <div dangerouslySetInnerHTML={{ __html: content }} />
    <Script src="/assets/js/swiper-bundle.min.js" onReady={() => setReady(true)} />
    {ready && <Script src="/assets/js/main.js" />}
  </>
}
