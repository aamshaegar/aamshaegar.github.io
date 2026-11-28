// "/" on a static host: send the visitor to /it/ or /en/ according to the browser language.
const script = `var l=(navigator.languages||[navigator.language||"en"]).some(function(x){return /^it\\b/i.test(x)})?"it":"en";location.replace("/"+l+"/"+location.hash)`;

export default function RootPage() {
  return (
    <html lang="en">
      <head>
        <title>Michele Colombino</title>
        <meta name="robots" content="noindex" />
        <noscript><meta httpEquiv="refresh" content="0; url=/en/" /></noscript>
        <script dangerouslySetInnerHTML={{ __html: script }} />
      </head>
      <body>
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- plain fallback page, no React runtime */}
        <a href="/en/">English</a>{" · "}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a href="/it/">Italiano</a>
      </body>
    </html>
  );
}
