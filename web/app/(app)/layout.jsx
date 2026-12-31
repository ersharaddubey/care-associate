import '../../global.css';
import Shell from '../../components/Shell';

export default function WorkspaceLayout({ children }) {
  return <Shell>{children}</Shell>;
}

export const viewport = { width: 'device-width', initialScale: 1, themeColor: '#0F4C8A' };
