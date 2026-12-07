'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';

export default function ContentImage({ src, alt, className, width, height, fallback }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => setFailed(false), [src]);

  if (!src || failed) return fallback || null;

  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      unoptimized
      className={className}
      onError={() => setFailed(true)}
    />
  );
}
