import React from "react";
import { ArrowRight, Target, Users, Zap, TrendingUp, CheckCircle, ArrowUp } from "lucide-react";

export default function HRLandingPage() {
  const services = [
    { icon: Target, title: "Permanent hiring solutions" },
    { icon: Users, title: "Contract and temporary staffing" },
    { icon: Zap, title: "Startup hiring support" },
    { icon: TrendingUp, title: "Bulk and rapid hiring" },
    { icon: CheckCircle, title: "Industry-specific recruitment solutions" },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0b1220] via-[#0e1730] to-[#050913] text-white">
      <header className="sticky top-0 z-50 backdrop-blur bg-black/40 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="font-bold text-xl">
            Sapiensync
            <span className="block text-sm text-yellow-400">by HOGC</span>
          </div>
          <nav className="hidden md:flex gap-8 text-gray-300">
            <a href="#">Home</a>
            <a href="#">Services</a>
            <a href="#">About Us</a>
            <a href="#">Industries</a>
            <a href="#">Contact</a>
          </nav>
        </div>
      </header>

      <section className="max-w-7xl mx-auto px-6 py-28">
        <span className="inline-block mb-6 px-5 py-2 rounded-full bg-yellow-400/10 text-yellow-400 text-sm">
          ✨ Fast-Growing HR Recruitment Partner
        </span>
        <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
          Connecting the Right Talent <br />
          with <span className="text-yellow-400">Growing Businesses</span>
        </h1>
        <p className="mt-6 max-w-2xl text-gray-300">
          HOGC is a fast-growing HR recruitment and staffing startup helping businesses across India hire smarter and faster.
        </p>
        <button className="mt-10 inline-flex items-center gap-2 bg-yellow-400 text-black px-8 py-4 rounded-xl font-semibold">
          Get Started <ArrowRight size={18} />
        </button>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-28">
  <h2 className="text-5xl font-extrabold text-center">What We Do</h2>
  <p className="mt-6 text-center text-gray-300 max-w-4xl mx-auto leading-relaxed">
    As a young and agile recruitment partner, we understand the hiring challenges
    modern businesses face — and we deliver practical, scalable, and cost-effective
    hiring solutions that help organizations grow with confidence.
  </p>

  <div className="mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
    {[
      { icon: Target, title: "Permanent hiring solutions" },
      { icon: Users, title: "Contract and temporary staffing" },
      { icon: Zap, title: "Startup hiring support" },
      { icon: TrendingUp, title: "Bulk and rapid hiring" },
      { icon: CheckCircle, title: "Industry-specific recruitment solutions" },
    ].map((service, index) => (
      <div
        key={index}
        className="bg-gradient-to-br from-[#141e38] to-[#0b1220] border border-white/10 rounded-3xl p-8 flex flex-col items-start justify-between min-h-[220px] hover:border-yellow-400/40 transition"
      >
        <div className="h-14 w-14 rounded-2xl bg-white flex items-center justify-center">
          <service.icon className="text-yellow-500" size={26} />
        </div>
        <h3 className="mt-6 text-lg font-semibold leading-snug">{service.title}</h3>
      </div>
    ))}
  </div>

  <p className="mt-16 text-center text-gray-300">
    From sourcing to screening and onboarding support, we help you hire the right people, faster.
  </p>
</section>

<section className="max-w-7xl mx-auto px-6 py-28">
<div className="max-w-3xl mx-auto text-center">
<h2 className="text-5xl font-extrabold leading-tight">Why Choose<br />Sapiensync?</h2>
<p className="mt-6 text-gray-300">
We deliver recruitment solutions that are practical, scalable, and designed
to help your business grow with confidence.
</p>


<ul className="mt-10 space-y-5 inline-block text-left">
{[
"End-to-end recruitment solutions",
"Industry-specific hiring expertise",
"Quick turnaround time",
"Quality-driven screening process",
"Flexible & cost-effective hiring models",
"Customised staffing strategies",
"Cost-effective and scalable recruitment models",
].map((item, i) => (
<li key={i} className="flex items-center gap-4 text-gray-200">
<span className="h-6 w-6 rounded-full bg-yellow-400 text-black flex items-center justify-center">✓</span>
{item}
</li>
))}
</ul>
</div>
</section>

  {/* LEFT CONTENT */}
{/*      <section className="max-w-7xl mx-auto px-6 py-28 grid md:grid-cols-2 gap-16 items-start">

  <div>
    <h2 className="text-5xl font-extrabold leading-tight">Why Choose<br />Sapiensync?</h2>
    <p className="mt-6 max-w-lg text-gray-300">
      We deliver recruitment solutions that are practical, scalable, and designed
      to help your business grow with confidence.
    </p>

    <ul className="mt-10 space-y-5">
      {[
        "End-to-end recruitment solutions",
        "Industry-specific hiring expertise",
        "Quick turnaround time",
        "Quality-driven screening process",
        "Flexible & cost-effective hiring models",
        "Customised staffing strategies",
        "Cost-effective and scalable recruitment models",
      ].map((item, index) => (
        <li key={index} className="flex items-center gap-4 text-gray-200">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-yellow-400 text-black text-sm font-bold">✓</span>
          {item}
        </li>
      ))}
    </ul>
  </div> */}

  {/* RIGHT STATS CARD */}
  {/*<div className="bg-gradient-to-br from-[#1b2745] to-[#0b1220] rounded-3xl p-10 space-y-8">
    <div className="flex items-center gap-6">
      <div className="h-12 w-12 rounded-xl bg-yellow-400/80" />
      <div>
        <h3 className="text-3xl font-bold">10,000+</h3>
        <p className="text-gray-400">Candidates Placed</p>
      </div>
    </div>

    <div className="flex items-center gap-6">
      <div className="h-12 w-12 rounded-xl bg-blue-500" />
      <div>
        <h3 className="text-3xl font-bold">500+</h3>
        <p className="text-gray-400">Happy Clients</p>
      </div>
    </div>

    <div className="flex items-center gap-6">
      <div className="h-12 w-12 rounded-xl bg-green-500" />
      <div>
        <h3 className="text-3xl font-bold">12+</h3>
        <p className="text-gray-400">Industries Served</p>
      </div>
    </div>
  </div>
</section>*/}

      {/* OUR SERVICES */}
      <section className="max-w-7xl mx-auto px-6 py-28">
        <h2 className="text-5xl font-extrabold text-center">Our Services</h2>
        <p className="mt-6 text-center text-gray-300 max-w-4xl mx-auto leading-relaxed">
          At HOGC Pvt Ltd, we offer a wide range of recruitment and HR services tailored to meet diverse business needs.
        </p>

        <div className="mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              title: "Permanent Recruitment",
              desc: "We help organisations hire skilled professionals for long-term roles. Our structured recruitment process ensures cultural fit, role alignment, and long-term retention.",
            },
            {
              title: "Contract & Temporary Staffing",
              desc: "Flexible staffing solutions to meet short-term or project-based requirements. We manage sourcing, onboarding, and payroll coordination.",
            },
            {
              title: "Bulk / Volume Hiring",
              desc: "Efficient hiring for large workforce requirements within tight timelines without compromising quality.",
            },
            {
              title: "Executive Search & Leadership Hiring",
              desc: "Specialised recruitment for senior and leadership positions using targeted search and confidential hiring practices.",
            },
            {
              title: "Campus Recruitment",
              desc: "End-to-end campus hiring support including coordination with institutions, candidate screening, and onboarding assistance.",
            },
            {
              title: "Payroll & HR Support Services",
              desc: "We assist organisations with payroll coordination, statutory compliance support, and HR operational assistance.",
            },
          ].map((service, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-[#141e38] to-[#0b1220] border border-white/10 rounded-3xl p-8 hover:border-yellow-400/40 transition"
            >
              <h3 className="text-xl font-semibold mb-4">{service.title}</h3>
              <p className="text-gray-300 leading-relaxed">{service.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* OUR INDUSTRIES */}
      <section className="max-w-7xl mx-auto px-6 py-28">
        <h2 className="text-5xl font-extrabold text-center">Our Industries</h2>
        <p className="mt-6 text-center text-gray-300 max-w-4xl mx-auto leading-relaxed">
          We serve clients across multiple industries, providing customised recruitment solutions based on domain expertise and market demand.
        </p>

        <h3 className="mt-16 text-3xl font-bold text-center">Industries We Serve</h3>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { title: "Information Technology (IT & ITES)", img: "https://images.unsplash.com/photo-1518770660439-4636190af475" },
            { title: "Manufacturing & Engineering", img: "https://images.unsplash.com/photo-1581092334651-ddf26d9a09d0" },
            { title: "Banking, Finance & Insurance", img: "https://images.unsplash.com/photo-1521790945508-bf2a36314e85?auto=format&fit=crop&w=800&q=80" },
            { title: "Healthcare & Life Sciences", img: "https://unsplash.com/photos/group-of-doctors-walking-in-corridor-on-medical-conference-talking-ZgLTbwiRYv4" },
            { title: "Retail & E-commerce", img: "https://unsplash.com/photos/online-seller-works-at-home-office-and-packs-shipping-delivery-box-to-customer-small-business-owner-or-entrepreneur-doing-e-commerce-business-on-the-internet-JUnXty3Z0Fs" },
            { title: "Education & EdTech", img: "https://images.unsplash.com/photo-1523240795612-9a054b0db644" },
            { title: "Telecom", img: "https://unsplash.com/photos/the-flow-of-data-across-a-connected-world-world-map-courtesy-of-nasa-httpsvisibleearthnasagovviewphpid55167-xQLb4F23jdM" },
            { title: "Logistics & Supply Chain", img: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d" },
            { title: "Hospitality & Travel", img: "https://images.unsplash.com/photo-1502920514313-52581002a659" },
            { title: "BPO / KPO / Customer Support", img: "https://images.unsplash.com/photo-1581090700227-1e37b190418e" },
            { title: "Sales & Marketing", img: "https://images.unsplash.com/photo-1552664730-d307ca884978" },
            { title: "Construction & Infrastructure", img: "https://images.unsplash.com/photo-1503387762-592deb58ef4e" },
          ].map((industry, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-[#141e38] to-[#0b1220] border border-white/10 rounded-3xl overflow-hidden hover:border-yellow-400/40 transition"
            >
              <img
                src={industry.img}
                alt={industry.title}
                className="h-36 w-full object-cover"
              />
              <div className="p-6">
                <h4 className="text-lg font-semibold">{industry.title}</h4>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 bg-gradient-to-br from-[#1b2745] to-[#0b1220] rounded-3xl p-12 text-center">
          <h3 className="text-3xl font-bold">Our Industry Approach</h3>
          <p className="mt-6 max-w-4xl mx-auto text-gray-300 leading-relaxed">
            We understand that every industry has unique hiring challenges. Our recruiters specialise in industry-specific talent mapping, skill assessment, and compliance-driven hiring to deliver the best results.
          </p>
        </div>
      </section>

      {/* CONTACT / CTA SECTION */}
      <section className="max-w-7xl mx-auto px-6 py-28">
        <h2 className="text-5xl font-extrabold text-center">Looking for the Right Talent?</h2>
        <p className="mt-6 text-center text-gray-300">
          Partner with HOGC and experience recruitment that delivers real value.
        </p>

        <div className="mt-20 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* LEFT CONTACT INFO */}
          <div className="space-y-10">
            <div className="flex items-center gap-6">
              <div className="h-14 w-14 rounded-2xl bg-yellow-400/20 flex items-center justify-center text-yellow-400">
                📞
              </div>
              <div>
                <p className="text-gray-400">Phone</p>
                <p className="font-semibold">Contact us for details</p>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <div className="h-14 w-14 rounded-2xl bg-blue-500/20 flex items-center justify-center text-blue-400">
                ✉️
              </div>
              <div>
                <p className="text-gray-400">Email</p>
                <p className="font-semibold">Contact us for details</p>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <div className="h-14 w-14 rounded-2xl bg-green-500/20 flex items-center justify-center text-green-400">
                📍
              </div>
              <div>
                <p className="text-gray-400">Address</p>
                <p className="font-semibold">India</p>
              </div>
            </div>
          </div>

          {/* RIGHT CTA CARD */}
          <div className="bg-gradient-to-br from-[#1b2745] to-[#0b1220] rounded-3xl p-14">
            <h3 className="text-4xl font-bold">Ready to Transform Your Workforce Strategy?</h3>
            <p className="mt-6 text-gray-300">
              Contact us today to discuss your hiring needs and discover how we can help you build the perfect team.
            </p>
            <button className="mt-10 inline-flex items-center gap-2 bg-yellow-400 text-black px-10 py-4 rounded-xl font-semibold">
              Get In Touch <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 py-10 text-center text-gray-400">
        © 2026 Sapiensync by HOGC Pvt Ltd. All rights reserved.
      </footer>

      <button onClick={scrollToTop} className="fixed bottom-6 right-6 bg-yellow-400 text-black p-3 rounded-full shadow-lg">
        <ArrowUp size={18} />
      </button>
    </div>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex items-center gap-4">
      <div className="w-12 h-12 rounded-xl bg-yellow-400/20 flex items-center justify-center text-yellow-400 font-bold">+</div>
      <div>
        <h3 className="text-2xl font-bold">{value}</h3>
        <p className="text-gray-400 text-sm">{label}</p>
      </div>
    </div>
  );
}
