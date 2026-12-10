"use client";

import Link from "next/link";
import { useEffect } from "react";
import { Button, buttonVariants } from "@/components/ui/Button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Application error:", error);
  }, [error]);

  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-6 pb-24 pt-32 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.25em] text-accent">
        Something went wrong
      </p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
        Unexpected Error
      </h1>
      <p className="mt-4 max-w-md leading-relaxed text-muted-foreground">
        An unexpected error occurred while loading this page. You can try
        reloading or return to the home page.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <Button size="lg" onClick={reset}>
          Try Again
        </Button>
        <Link
          href="/"
          className={buttonVariants({ variant: "outline", size: "lg" })}
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
