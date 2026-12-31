'use client';

import Image, { ImageProps } from 'next/image';

// Shows a picture straight from the site that stores it. Plain next/image makes Netlify fetch, resize and
// send every picture, which uses up the monthly credits.

const EBAY_SIZES = [140, 225, 300, 400, 500, 640, 960, 1200, 1600];
const EBAY_SIZE_IN_URL = /\/s-l\d+\.\w+$/;

const isImageKit = (src: string) => src.startsWith('https://ik.imagekit.io/');
const isEbay = (src: string) => src.startsWith('https://i.ebayimg.com/') && EBAY_SIZE_IN_URL.test(src);

// ImageKit and eBay can send a smaller copy when asked through the address.
const loader = ({ src, width }: { src: string; width: number }) => {
  if (isImageKit(src)) return `${src}?tr=w-${width},q-75`;
  const size = EBAY_SIZES.find(s => s >= width) ?? 1600;
  return src.replace(EBAY_SIZE_IN_URL, `/s-l${size}.webp`);
};

export default function DirectImage(props: Omit<ImageProps, 'src' | 'loader' | 'unoptimized'> & { src: string }) {
  const { src, alt, ...rest } = props;
  // Discogs, YouTube and TMDB pictures are already small, so they are used as they are.
  return isImageKit(src) || isEbay(src)
    ? <Image {...rest} src={src} alt={alt} loader={loader} />
    : <Image {...rest} src={src} alt={alt} unoptimized />;
}
