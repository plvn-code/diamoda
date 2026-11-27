import Image from "next/image";

/** The shop's logo: the pink fur «DM» monogram (cut out of the Instagram avatar) + the wordmark. */
export function Monogram({ className = "", size = 240 }: { className?: string; size?: 240 | 600 }) {
  return <Image src={`/brand/dm-${size}.png`} alt="" width={size === 240 ? 219 : 548} height={size} className={`mono ${className}`} aria-hidden unoptimized />;
}

export function Wordmark({ className = "" }: { className?: string }) {
  return <span className={`word ${className}`}>DIAMODA</span>;
}
