export default function Home() {
  const faqs = [
    {
      q: "How does the website scan work?",
      a: "We crawl your site to detect cookies, tracking scripts (Google Analytics, Meta Pixel, etc.), and data collection practices, then generate a tailored policy."
    },
    {
      q: "Is the generated policy legally valid in the EU?",
      a: "Yes. Policies are built on GDPR-compliant legal templates and cover all required disclosures. We recommend a legal review for complex cases."
    },
    {
      q: "What happens when my site changes?",
      a: "Our automated monitoring re-scans your site periodically and alerts you when updates to your privacy policy or cookie banner are needed."
    }
  ];

  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-20">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          GDPR Compliance
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Generate a GDPR Privacy Policy{" "}
          <span className="text-[#58a6ff]">from Your Website Scan</span>
        </h1>
        <p className="text-[#8b949e] text-lg mb-8 max-w-xl mx-auto">
          Paste your URL. We detect every cookie and tracker. Get a legally compliant privacy policy and cookie banner — automatically updated when your site changes.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-4 rounded-lg text-lg transition-colors"
        >
          Get Started — $15/mo
        </a>
        <p className="text-[#8b949e] text-sm mt-4">No credit card required for scan preview. Cancel anytime.</p>
      </section>

      {/* Features strip */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-20">
        {[
          { icon: "🔍", title: "Auto-Scan", desc: "Detects cookies, pixels & trackers" },
          { icon: "📄", title: "Legal Templates", desc: "GDPR-ready policy in minutes" },
          { icon: "🔔", title: "Auto-Updates", desc: "Alerts when your site changes" }
        ].map((f) => (
          <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5 text-center">
            <div className="text-3xl mb-2">{f.icon}</div>
            <div className="font-semibold text-white mb-1">{f.title}</div>
            <div className="text-[#8b949e] text-sm">{f.desc}</div>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8 max-w-sm mx-auto text-center">
          <div className="text-[#58a6ff] font-semibold uppercase tracking-widest text-sm mb-2">Pro</div>
          <div className="text-5xl font-bold text-white mb-1">$15</div>
          <div className="text-[#8b949e] mb-6">/month per site</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Full website cookie & tracker scan",
              "GDPR-compliant privacy policy",
              "Embeddable cookie consent banner",
              "Automated monitoring & alerts",
              "Unlimited policy updates",
              "Email support"
            ].map((item) => (
              <li key={item} className="flex items-start gap-2 text-[#c9d1d9] text-sm">
                <span className="text-[#58a6ff] mt-0.5">✓</span>{item}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg transition-colors"
          >
            Start Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {faqs.map((faq) => (
            <div key={faq.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <div className="font-semibold text-white mb-2">{faq.q}</div>
              <div className="text-[#8b949e] text-sm leading-relaxed">{faq.a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-xs border-t border-[#30363d] pt-8">
        &copy; {new Date().getFullYear()} GDPR Policy Generator. Built for EU compliance.
      </footer>
    </main>
  );
}
