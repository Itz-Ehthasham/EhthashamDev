const navLinks = [
  { label: "Home", href: "#", active: true },
  { label: "Studio", href: "#", active: false },
  { label: "About", href: "#", active: false },
  { label: "Journal", href: "#", active: false },
  { label: "Reach Us", href: "#", active: false },
]

export default function HeroSection() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 z-0 h-full w-full object-cover"
      >
        <source
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4"
          type="video/mp4"
        />
      </video>

      <div className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-8 py-6">
        <h1
          className="text-3xl tracking-tight"
          style={{ fontFamily: "'Instrument Serif', serif", color: "hsl(0 0% 100%)" }}
        >
          Velorah<sup className="text-xs">®</sup>
        </h1>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={`text-sm transition-colors ${
                link.active
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button className="liquid-glass cursor-pointer rounded-full px-6 py-2.5 text-sm text-foreground transition-transform hover:scale-[1.03]">
          Begin Journey
        </button>
      </div>

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center px-6 pb-40 pt-32 text-center">
        <h1
          className="animate-fade-rise max-w-7xl text-5xl leading-[0.95] tracking-[-2.46px] font-normal sm:text-7xl md:text-8xl"
          style={{ fontFamily: "'Instrument Serif', serif" }}
        >
          Where{" "}
          <em className="not-italic text-muted-foreground">dreams</em> rise{" "}
          <em className="not-italic text-muted-foreground">
            through the silence.
          </em>
        </h1>

        <p className="animate-fade-rise-delay text-muted-foreground mt-8 max-w-2xl text-base leading-relaxed sm:text-lg">
          We're designing tools for deep thinkers, bold creators, and quiet
          rebels. Amid the chaos, we build digital spaces for sharp focus and
          inspired work.
        </p>

        <button className="animate-fade-rise-delay-2 liquid-glass mt-12 cursor-pointer rounded-full px-14 py-5 text-base text-foreground transition-transform hover:scale-[1.03]">
          Begin Journey
        </button>
      </div>
    </section>
  )
}
