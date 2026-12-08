import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import products from '../products.json';
import ProductDetailClient from './ProductDetailClient';

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return products.map(({slug}) => ({slug})); }
export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {slug} = await params;
  const product = products.find(p => p.slug === slug);
  if (!product) return {};
  const title = product.title;
  const description = product.shortDescription || title;
  return {title, description, alternates:{canonical:`/shop/${slug}`}, openGraph:{title,description, ...(product.photo ? {images:[product.photo]} : {})}, twitter:{card:'summary_large_image',title,description, ...(product.photo ? {images:[product.photo]} : {})}};
}
export default async function Page({params}: Props) {
  const {slug} = await params;
  const product = products.find(p => p.slug === slug);
  if (!product) notFound();
  return <ProductDetailClient key={slug} product={product} />;
}
