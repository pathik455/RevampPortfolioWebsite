
export const metadata = {
  title: 'Pathik Shah | AI Engineering & Data Systems',
  description: 'Pathik Shah is a software engineer focused on AI engineering, with production experience in data ingestion, observability, and automation.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="/assets/css/line.css" />
        <link rel="stylesheet" href="/assets/css/swiper-bundle.min.css" />
        <link rel="stylesheet" href="/assets/css/styles.css" />
        <link rel="stylesheet" href="/assets/css/studio.css" />
      </head>
      <body className="dark-theme">
        {children}
      </body>
    </html>
  )
}
