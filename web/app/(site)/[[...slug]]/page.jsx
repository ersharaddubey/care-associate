import { notFound } from 'next/navigation';
import Page from '../../../components/Page';
import { getPage, metadataFor, siteSlugs } from '../../../lib/pages';

export const dynamicParams = false;
export const generateStaticParams = () => siteSlugs().map((s) => ({ slug: s ? [s] : [] }));
const find = async (params) => getPage(((await params).slug ?? []).join('/')) ?? notFound();
export const generateMetadata = async ({ params }) => metadataFor(await find(params));
export default async function SitePage({ params }) {
  return <Page page={await find(params)} />;
}
