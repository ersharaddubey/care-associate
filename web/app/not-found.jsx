import nativeMain from '../lib/native-main';
import Page from '../components/Page';
import { getPage } from '../lib/pages';

export default async function NotFound() {
  return <Page page={getPage('404')} main={await nativeMain('404')} />;
}
