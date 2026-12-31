import '../../global.css';
import '../../tailwind.src.css';
import '../../polish.css';
import '../../glass.css';
import '../../src/admin-sidebar-match.css';
import '../../src/workspace.css';
import '../../components/workspace.css';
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
