import { Button, Container } from "@/components/ui/kit";

export default function NotFound() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden pt-32 pb-24">
      <div
        aria-hidden="true"
        className="bg-grid pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,black,transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-[120px]"
      />

      <Container className="relative text-center">
        <p className="font-mono text-sm uppercase tracking-[0.3em] text-accent">Error 404</p>
        <h1 className="mt-5 text-4xl font-semibold tracking-[-0.03em] sm:text-5xl md:text-6xl">
          This page doesn&apos;t exist.
        </h1>
        <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-muted">
          The link may be broken, or the page has moved on. Here&apos;s where to go instead.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <Button href="/" size="lg">
            Back to home
          </Button>
          <Button href="/#work" variant="secondary" size="lg">
            View projects
          </Button>
          <Button href="/#contact" variant="ghost" size="lg">
            Contact me
          </Button>
        </div>
      </Container>
    </section>
  );
}
