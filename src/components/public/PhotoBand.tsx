import { images } from '@/data/images'

/** One wide black-and-white interior, full-bleed between rules, below the fold. Square corners. */
export function PhotoBand() {
  return (
    <figure className="border-y border-rule bg-band py-[5px]">
      <div className="border-y border-rule">
        <img
          src={images.interior.src}
          srcSet={images.interior.srcSet}
          sizes="100vw"
          alt={images.interior.alt}
          width={1600}
          height={640}
          loading="lazy"
          decoding="async"
          className="block h-[240px] w-full object-cover object-[55%_60%] grayscale sm:h-[340px] lg:h-[460px]"
        />
      </div>
    </figure>
  )
}
