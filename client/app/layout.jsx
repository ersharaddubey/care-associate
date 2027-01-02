import '../global.css';
import localFont from 'next/font/local';

const careAssociateFont = localFont({
  src: '../assets/fonts/roboto-flex.woff2',
  variable: '--font-roboto-flex',
  weight: '100 1000',
  display: 'swap'
});

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={careAssociateFont.variable} suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}

export const viewport = { width: 'device-width', initialScale: 1, themeColor: '#0B6394' };
