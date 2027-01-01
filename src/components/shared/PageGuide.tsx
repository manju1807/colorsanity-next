import Link from 'next/link';

interface GuideTopic {
  title: string;
  text: string;
  link?: { name: string; href: string };
}

interface PageGuideProps {
  title: string;
  topics: GuideTopic[];
}

/** Explains the tool above it. Drawn on the server, so search engines can read it without scripts. */
export default function PageGuide({ title, topics }: PageGuideProps) {
  return (
    <section aria-labelledby="guide-title" className="mt-20 border-t pt-14">
      <h2 id="guide-title" className="text-heading">
        {title}
      </h2>
      <div className="mt-8 grid gap-x-10 gap-y-8 md:grid-cols-2">
        {topics.map(({ title: topic, text, link }) => (
          <div key={topic}>
            <h3 className="text-subheading">{topic}</h3>
            <p className="mt-1.5 max-w-prose text-body text-pretty text-muted-foreground">
              {text}
              {link && (
                <>
                  {' '}
                  <Link
                    href={link.href}
                    className="text-foreground underline underline-offset-4 hover:no-underline"
                  >
                    {link.name}
                  </Link>
                  .
                </>
              )}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
