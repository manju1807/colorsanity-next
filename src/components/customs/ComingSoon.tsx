import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

interface ComingSoonProps {
  title?: string;
  message?: string;
}

const ComingSoon: React.FC<ComingSoonProps> = ({
  title = "Coming Soon 🚀",
  message = "This page is under development. Stay tuned for something awesome!",
}) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center px-4">
      {/* Title */}
      <h1 className="text-4xl font-bold tracking-tight text-foreground">
        {title}
      </h1>

      {/* Message */}
      <p className="mt-4 text-lg text-muted-foreground max-w-md">{message}</p>

      {/* CTA */}
      <div className="mt-8">
        <Button asChild size="lg" className="rounded-xl shadow-md">
          <Link href="/">Go Back Home</Link>
        </Button>
      </div>
    </div>
  );
};

export default ComingSoon;
