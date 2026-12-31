import Shell from '../components/Shell';
import nativeMain from '../lib/native-main';
import Page from '../components/Page';
import { getPage } from '../lib/pages';

export default async function NotFound() {
  return <Shell><Page page={getPage('404')} main={await nativeMain('404')} /></Shell>;
}
