import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center px-4">
      {/* Big 404 text */}
      <h1 className="text-6xl font-extrabold tracking-tight text-foreground">
        404
      </h1>
      <p className="mt-4 text-lg text-muted-foreground max-w-md">
        Oops! The page you’re looking for doesn’t exist or has been moved.
      </p>

      {/* Actions */}
      <div className="mt-8">
        <Button asChild size="lg" className="rounded-xl shadow-md">
          <Link href="/">Go Back Home</Link>
        </Button>
      </div>
    </div>
  );
};

export default NotFound;
