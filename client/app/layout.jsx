import localFont from 'next/font/local';
import Shell, { viewport } from '../components/Shell';

// Manrope, bundled so the build never needs to download from Google Fonts.
const font = localFont({ src: '../assets/fonts/manrope.woff2', variable: '--font-inter', weight: '200 800', display: 'swap' });
const headFont = localFont({ src: '../assets/fonts/manrope.woff2', variable: '--font-plus-jakarta', weight: '200 800', display: 'swap' });

export default function RootLayout({ children }) {
  return <Shell fontClassName={`${headFont.variable} ${font.variable}`}>{children}</Shell>;
}

export { viewport };
