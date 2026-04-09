import { LuxuryButton } from "@/components/ui/luxury-button";

export default function NotFound() {
  return (
    <div className="luxury-container flex min-h-[70vh] items-center justify-center py-24">
      <div className="glass-panel max-w-2xl rounded-[2.25rem] p-10 text-center">
        <p className="text-[11px] uppercase tracking-[0.45em] text-primary/80">Not Found</p>
        <h1 className="mt-4 font-heading text-5xl tracking-[0.04em] text-foreground">That residence is no longer in view.</h1>
        <p className="mt-5 text-sm leading-7 text-muted-foreground">
          The page you requested could not be found. Return to the collection to continue exploring.
        </p>
        <div className="mt-8 flex justify-center">
          <LuxuryButton href="/properties">Back to Properties</LuxuryButton>
        </div>
      </div>
    </div>
  );
}
