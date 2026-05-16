export default function NoventrasWebsite() {
  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans">
      {/* Navbar */}
      <header className="w-full border-b border-slate-200 bg-white sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-wide text-blue-700">NOVENTRAS</h1>
            <p className="text-sm text-slate-500">Smart Solutions. Scalable Growth.</p>
          </div>

          <nav className="hidden md:flex gap-8 text-sm font-medium text-slate-700">
            <a href="#services" className="hover:text-blue-600">Services</a>
            <a href="#about" className="hover:text-blue-600">About</a>
            <a href="#pricing" className="hover:text-blue-600">Pricing</a>
            <a href="#contact" className="hover:text-blue-600">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-blue-600 font-semibold mb-4 uppercase tracking-wider">
            Analytics • Development • Automation
          </p>

          <h2 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
            Building Smart Digital Solutions for Modern Businesses.
          </h2>

          <p className="text-lg text-slate-600 mb-8 leading-relaxed">
            Noventras helps startups and growing businesses scale smarter through business analysis, web development, automation, and data-driven solutions.
          </p>

          <div className="flex gap-4 flex-wrap">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-2xl shadow-lg transition-all">
              Get Started
            </button>

            <button className="border border-slate-300 hover:border-blue-600 hover:text-blue-600 px-6 py-3 rounded-2xl transition-all">
              View Services
            </button>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-700 to-slate-900 rounded-[32px] p-10 text-white shadow-2xl">
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl">
              <h3 className="text-2xl font-bold mb-2">Business Analysis</h3>
              <p className="text-sm text-slate-200">Requirement gathering, workflow optimization, and strategic insights.</p>
            </div>

            <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl">
              <h3 className="text-2xl font-bold mb-2">Web Development</h3>
              <p className="text-sm text-slate-200">Modern, responsive, and scalable business websites.</p>
            </div>

            <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl">
              <h3 className="text-2xl font-bold mb-2">Automation</h3>
              <p className="text-sm text-slate-200">Smart workflows and operational automation solutions.</p>
            </div>

            <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl">
              <h3 className="text-2xl font-bold mb-2">Analytics</h3>
              <p className="text-sm text-slate-200">Dashboards, KPI reporting, and data visualization.</p>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="bg-slate-50 py-24">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="text-blue-600 font-semibold uppercase tracking-wide mb-4">
            About Noventras
          </p>

          <h2 className="text-4xl font-bold mb-6">
            Turning Ideas Into Scalable Digital Experiences.
          </h2>

          <p className="text-lg text-slate-600 max-w-4xl mx-auto leading-relaxed">
            We help businesses improve operations, streamline processes, and grow through modern technology solutions. From analytics and dashboards to custom websites and automation systems, Noventras combines innovation and execution to deliver measurable impact.
          </p>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-blue-600 font-semibold uppercase tracking-wide mb-4">
              Our Services
            </p>

            <h2 className="text-4xl font-bold">What We Do</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Business Analysis',
                desc: 'Process optimization, requirement gathering, stakeholder management, and strategic consulting.',
              },
              {
                title: 'Web Development',
                desc: 'Responsive websites, business platforms, landing pages, and custom web applications.',
              },
              {
                title: 'Data Analytics',
                desc: 'Interactive dashboards, reporting systems, KPI tracking, and business intelligence.',
              },
              {
                title: 'Automation Solutions',
                desc: 'Workflow automation, integrations, and productivity enhancement systems.',
              },
              {
                title: 'Dashboard & Reporting',
                desc: 'Powerful visual reports that help businesses make smarter decisions.',
              },
              {
                title: 'Digital Consulting',
                desc: 'Technology strategy and scalable digital transformation solutions.',
              },
            ].map((service, index) => (
              <div
                key={index}
                className="border border-slate-200 rounded-3xl p-8 hover:shadow-xl transition-all bg-white"
              >
                <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                <p className="text-slate-600 leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="bg-slate-900 text-white py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-blue-400 font-semibold uppercase tracking-wide mb-4">
              Pricing
            </p>

            <h2 className="text-4xl font-bold">Flexible Solutions for Every Business</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Starter',
                price: '₹10k+',
                features: ['Landing Page Website', 'Basic Analytics', 'Email Support'],
              },
              {
                title: 'Growth',
                price: '₹35k+',
                features: ['Business Website', 'Dashboards & Reporting', 'Automation Setup'],
              },
              {
                title: 'Enterprise',
                price: 'Custom',
                features: ['Custom Development', 'Advanced Analytics', 'Dedicated Support'],
              },
            ].map((plan, index) => (
              <div
                key={index}
                className="bg-white/10 border border-white/10 rounded-3xl p-8 backdrop-blur-md"
              >
                <h3 className="text-2xl font-bold mb-4">{plan.title}</h3>
                <p className="text-5xl font-bold mb-6 text-blue-400">{plan.price}</p>

                <ul className="space-y-3 text-slate-200">
                  {plan.features.map((feature, idx) => (
                    <li key={idx}>✔ {feature}</li>
                  ))}
                </ul>

                <button className="mt-8 w-full bg-blue-600 hover:bg-blue-700 transition-all py-3 rounded-2xl font-semibold">
                  Get Started
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <p className="text-blue-600 font-semibold uppercase tracking-wide mb-4">
            Contact Us
          </p>

          <h2 className="text-5xl font-bold mb-6">
            Let’s Build Something Amazing Together.
          </h2>

          <p className="text-lg text-slate-600 mb-10 max-w-3xl mx-auto">
            Whether you need business analysis, dashboards, automation, or modern web solutions — Noventras is here to help your business scale smarter.
          </p>

          <div className="flex justify-center gap-4 flex-wrap">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-2xl shadow-lg transition-all">
              Schedule a Consultation
            </button>

            <button className="border border-slate-300 hover:border-blue-600 hover:text-blue-600 px-8 py-4 rounded-2xl transition-all">
              hello@noventras.com
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 py-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="text-2xl font-bold text-white">NOVENTRAS</h3>
            <p className="text-sm mt-1">Analytics. Technology. Growth.</p>
          </div>

          <p className="text-sm">
            © 2026 Noventras. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
