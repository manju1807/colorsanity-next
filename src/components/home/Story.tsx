import Image from 'next/image';
import profilePhoto from '@/assets/manjunath-r.webp';
import Reveal from '@/components/motion/Reveal';
import { Button } from '@/components/ui/button';
import { socialLinks } from '@/constants/footer';

/** A short note from the maker, signed with a portrait and profile links. */
export default function Story() {
  return (
    <Reveal effect="items">
      <section
        aria-labelledby="story-title"
        className="grid gap-x-14 gap-y-6 border-t py-16 lg:grid-cols-[1fr_1.5fr] md:py-24"
      >
        <h2 id="story-title" className="text-title text-balance">
          Why I made ColorSanity
        </h2>
        <div className="max-w-2xl">
          <p className="text-heading font-medium text-pretty">
            For years, I struggled to make my projects look good. It took advanced design skills, or
            hours of trial and error.
          </p>
          <p className="mt-4 text-lead text-pretty text-muted-foreground">
            So I built ColorSanity, to help anyone create professional-quality designs without a
            design background.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-4 border-t pt-6">
            <div className="flex items-center gap-3.5">
              <span className="size-14 shrink-0 overflow-hidden rounded-full ring-1 ring-border">
                {/* The photo shows the upper body, so it is enlarged around the face. */}
                <Image
                  src={profilePhoto}
                  alt=""
                  width={128}
                  height={128}
                  className="size-full origin-[50%_12%] scale-[1.8] object-cover"
                />
              </span>
              <p className="text-body">
                <span className="block font-semibold">Manjunath R</span>
                <span className="block text-label font-normal text-muted-foreground">
                  Creator and developer
                </span>
              </p>
            </div>
            <ul className="flex gap-2">
              {socialLinks.map(({ name, link, Icon }) => (
                <li key={name}>
                  <Button asChild variant="outline" size="sm">
                    <a href={link} target="_blank" rel="noopener noreferrer">
                      <Icon />
                      {name}
                    </a>
                  </Button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </Reveal>
  );
}
