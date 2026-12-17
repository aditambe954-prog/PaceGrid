import { useState } from 'react';
import { BRAND_MAP } from '../data/brands';
import { ShoeSKU } from '../types/footwear';
import { ShoeIllustration } from './ShoeIllustration';

export function getBrandAccurateShoeImage(shoe: ShoeSKU): string {
  if (shoe.image) return shoe.image;

  switch (shoe.brandId) {
    case 'nike':
      return shoe.category === 'Comfort' || shoe.category === 'Casual'
        ? '/src/assets/images/nike-knit-comfort-walking-shoe.jpg'
        : '/src/assets/images/nike-alphafly-volt-running-shoe.jpg';
    case 'adidas':
      return '/src/assets/images/adidas-adizero-blue-running-shoe.jpg';
    case 'puma':
      return '/src/assets/images/puma-deviate-nitro-running-shoe.jpg';
    case 'reebok':
      return '/src/assets/images/reebok-crossfit-gym-training-shoe.jpg';
    case 'skechers':
      return '/src/assets/images/skechers-arch-fit-walking-shoe.jpg';
    case 'asics':
      return shoe.id === 'asics-novablast-4' || shoe.id === 'asics-metaspeed-sky-paris'
        ? '/src/assets/images/asics-road-running-blue-shoe.jpg'
        : '/src/assets/images/asics-gel-kayano-running-shoe.jpg';
    case 'campus':
      return '/src/assets/images/campus-air-capsule-running-shoe.jpg';
    case 'redtape':
      return '/src/assets/images/red-tape-court-casual-sneaker.jpg';
    case 'sparx':
      return '/src/assets/images/sparx-black-red-running-shoe.jpg';
    case 'woodland':
      return '/src/assets/images/woodland-olive-nubuck-trekking-boot.jpg';
    default:
      return BRAND_MAP[shoe.brandId].heroImage;
  }
}

interface ShoeImageProps {
  shoe: ShoeSKU;
  angle?: number;
  className?: string;
  imgClassName?: string;
  mode?: 'photo' | 'blueprint';
  priority?: boolean;
}

export function ShoeImage({
  shoe,
  angle = 0,
  className = 'w-full h-full',
  imgClassName = 'w-full h-full object-cover',
  mode = 'photo',
  priority = false,
}: ShoeImageProps) {
  const [hasError, setHasError] = useState(false);
  const src = getBrandAccurateShoeImage(shoe);
  const brand = BRAND_MAP[shoe.brandId];
  const isWide = src.includes('nike-alphafly-volt-running-shoe');

  if (mode === 'blueprint' || hasError) {
    return (
      <div className={className}>
        <ShoeIllustration
          silhouette={shoe.silhouette}
          palette={shoe.palette}
          brandId={shoe.brandId}
          name={shoe.name}
          angle={angle}
        />
      </div>
    );
  }

  const scaleX = 1 - Math.abs(angle) * 0.008;
  const skewY = angle * 0.25;

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <img
        src={src}
        alt={`${brand.name} ${shoe.name} ${shoe.category.toLowerCase()} shoe in ${shoe.colorway} colorway`}
        width={isWide ? 960 : 800}
        height={isWide ? 536 : 598}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
        onError={() => setHasError(true)}
        style={
          angle !== 0
            ? {
                transform: `perspective(800px) rotateY(${angle * 1.4}deg) scaleX(${scaleX}) skewY(${skewY}deg)`,
                transition: 'transform 160ms cubic-bezier(0.16, 1, 0.3, 1)',
              }
            : undefined
        }
        className={imgClassName}
      />
    </div>
  );
}
