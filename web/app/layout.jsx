import { Inter, Plus_Jakarta_Sans } from 'next/font/google';
import Shell, { viewport } from '../components/Shell';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-plus-jakarta',
  display: 'swap'
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-inter',
  display: 'swap'
});

export default function RootLayout({ children }) {
  return (
    <Shell fontClassName={`${plusJakarta.variable} ${inter.variable}`}>
      {children}
    </Shell>
  );
}

export { viewport };
