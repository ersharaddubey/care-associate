import '../../global.css';
import SiteBehaviour from '../../components/SiteBehaviour';

export default function WorkspaceLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        {children}
        <SiteBehaviour />
      </body>
    </html>
  );
}
export const viewport = { width: 'device-width', initialScale: 1, themeColor: '#0F4C8A' };
