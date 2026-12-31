export default function Shell({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {['tailwind', 'polish', 'footer-design', 'site-design'].map((n) => <link key={n} rel="stylesheet" href={`/${n}.css`} />)}
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
export const viewport = { width: 'device-width', initialScale: 1, themeColor: '#0F4C8A' };
