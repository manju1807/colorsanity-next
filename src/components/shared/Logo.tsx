import Image from 'next/image';
import Link from 'next/link';

export default function Logo() {
  return (
    <Link
      href="/"
      className="flex w-fit items-center gap-2 rounded-sm"
      aria-label="ColorSanity home"
    >
      <Image src="/colorsanity-mark.svg" alt="" width={22} height={22} priority unoptimized />
      <span className="text-subheading">ColorSanity</span>
    </Link>
  );
}
