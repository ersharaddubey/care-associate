import Shell from '../components/Shell';
import Page from '../components/Page';
import { getPage } from '../lib/pages';

export default function NotFound() {
  return <Shell><Page page={getPage('404')} /></Shell>;
}
