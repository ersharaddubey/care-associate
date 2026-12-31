import Page from '../../../../components/Page';
import Dashboard from '../../../../components/Dashboard';
import { getPage, metadataFor } from '../../../../lib/pages';

export const metadata = { ...metadataFor(getPage('dashboard')), robots: { index: false, follow: false } };

export default function AppPage() {
  return <><Page page={getPage('dashboard')} /><Dashboard /></>;
}
