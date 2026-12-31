import { notFound } from 'next/navigation';
import nativeMain from '../../../lib/native-main';
import Page from '../../../components/Page';
import { getPage, metadataFor, siteSlugs } from '../../../lib/pages';

export const dynamicParams = false;
export const generateStaticParams = () => siteSlugs().map((s) => ({ slug: s ? [s] : [] }));
const find = async (params) => getPage(((await params).slug ?? []).join('/')) ?? notFound();
export const generateMetadata = async ({ params }) => metadataFor(await find(params));
export default async function SitePage({ params }) {
  const page = await find(params);
  const slug = ((await params).slug ?? []).join('/');
  return <Page page={page} main={page.native ? await nativeMain(slug) : null} />;
}
