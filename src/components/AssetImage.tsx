import type { ComponentPropsWithRef } from 'react';
import { withBase } from '@/lib/url';

type Props = Omit<ComponentPropsWithRef<'img'>, 'src'> & { src: string; alt: string };

/**
 * <img> for files in /public. next/image is intentionally not used: the site is a static export
 * with image optimisation disabled, and the files are already WebP. Prefixes the deploy base path.
 * React 19 passes `ref` through as a normal prop.
 */
export function AssetImage({ src, alt, ...rest }: Props) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={withBase(src)} alt={alt} {...rest} />;
}
