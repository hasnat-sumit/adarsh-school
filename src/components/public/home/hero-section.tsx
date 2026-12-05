import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/shared/container";

function HeroSection() {
  return (
    <section
      aria-labelledby="home-title"
      className="relative isolate flex min-h-[30rem] w-full items-center overflow-hidden bg-primary sm:min-h-[32rem] lg:min-h-[35rem]"
    >
      <Image
        src="/images/adarsh-campus-placeholder.webp"
        alt="Illustrative placeholder photograph of students arriving at a leafy school campus"
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-black/75 via-black/45 to-black/10"
      />

      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-28 bg-gradient-to-t from-black/35 to-transparent" />

      <Container width="wide" className="py-16 sm:py-20 lg:py-24">
        <div className="max-w-3xl text-white">
          <p className="mb-5 inline-flex rounded-full border border-white/35 bg-black/25 px-4 py-2 text-xs font-medium tracking-wide text-white/95 backdrop-blur-sm sm:text-sm">
            Illustrative campus photograph · Replace with approved school photo
          </p>
          <h1
            id="home-title"
            className="font-heading text-4xl leading-[1.06] font-semibold tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl"
          >
            Welcome to Adarsh School
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/90 sm:text-xl">
            A welcoming place to learn, grow and look ahead with confidence.
            Explore the school and its learning community.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Button
              size="lg"
              render={<Link href="#admissions" />}
              className="h-12 bg-white px-6 text-primary hover:bg-white/90"
            >
              Admissions
            </Button>
            <Button
              size="lg"
              variant="outline"
              render={<Link href="#welcome" />}
              className="h-12 border-white/70 bg-white/5 px-6 text-white hover:bg-white/15 hover:text-white"
            >
              About Us
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

export { HeroSection };
