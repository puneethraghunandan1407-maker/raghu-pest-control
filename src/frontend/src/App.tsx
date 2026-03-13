import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Award,
  Bug,
  Building2,
  CheckCircle2,
  ChevronDown,
  Clock,
  FlameKindling,
  Leaf,
  Menu,
  Phone,
  Pipette,
  Rat,
  Shield,
  Star,
  X,
  Zap,
} from "lucide-react";
import type { Variants } from "motion/react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

const PHONE = "8688000888";
const PHONE_HREF = `tel:${PHONE}`;

const services = [
  {
    icon: Bug,
    title: "Termite Control",
    desc: "Protect your structure from termite damage with our advanced treatment methods.",
    color: "text-amber-600",
    bg: "bg-amber-50",
  },
  {
    icon: Bug,
    title: "Cockroach Control",
    desc: "Eliminate cockroach infestations with safe and effective solutions.",
    color: "text-primary",
    bg: "bg-accent",
  },
  {
    icon: Rat,
    title: "Rodent Control",
    desc: "Keep rats and mice out with our comprehensive rodent management.",
    color: "text-stone-600",
    bg: "bg-stone-50",
  },
  {
    icon: Rat,
    title: "Rat Control",
    desc: "Targeted rat removal using humane and effective trapping systems.",
    color: "text-primary",
    bg: "bg-accent",
  },
  {
    icon: FlameKindling,
    title: "Bee Control",
    desc: "Safe bee removal and relocation by trained professionals.",
    color: "text-yellow-600",
    bg: "bg-yellow-50",
  },
  {
    icon: Shield,
    title: "Anti-Termite Treatment",
    desc: "Pre and post-construction anti-termite treatments to safeguard your property.",
    color: "text-primary",
    bg: "bg-accent",
  },
  {
    icon: Leaf,
    title: "General Pest Treatment",
    desc: "All-inclusive treatment for common household and commercial pests.",
    color: "text-emerald-600",
    bg: "bg-emerald-50",
  },
  {
    icon: Zap,
    title: "Lizard Control",
    desc: "Non-toxic lizard repellent solutions for your home and office.",
    color: "text-primary",
    bg: "bg-accent",
  },
  {
    icon: Building2,
    title: "Commercial Pest Control",
    desc: "Tailored pest management programs for businesses and industries.",
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    icon: Pipette,
    title: "Pipeline System in Pest Control",
    desc: "Advanced in-pipe treatment systems for long-term pest prevention.",
    color: "text-primary",
    bg: "bg-accent",
  },
];

const whyChooseUs = [
  {
    icon: Award,
    title: "10+ Years Experience",
    desc: "Trusted by thousands of homes and businesses across the region.",
  },
  {
    icon: CheckCircle2,
    title: "Certified Professionals",
    desc: "Trained and government-certified technicians for every job.",
  },
  {
    icon: Leaf,
    title: "Eco-Friendly Solutions",
    desc: "Safe for your family, pets, and the environment we share.",
  },
  {
    icon: Clock,
    title: "24/7 Support",
    desc: "Always available for emergencies and follow-up treatments.",
  },
];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { label: "Services", href: "#services" },
    { label: "Why Us", href: "#why" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/95 backdrop-blur-sm shadow-md" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center">
            <Shield className="w-5 h-5 text-primary-foreground" />
          </div>
          <span
            className={`font-bold text-sm md:text-base leading-tight transition-colors ${
              scrolled ? "text-foreground" : "text-white"
            }`}
          >
            RAGHU PEST CONTROL
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              data-ocid="nav.link"
              className={`text-sm font-medium transition-colors hover:text-primary ${
                scrolled ? "text-foreground" : "text-white/90"
              }`}
            >
              {l.label}
            </a>
          ))}
          <Button
            asChild
            size="sm"
            className="bg-primary text-primary-foreground hover:bg-primary/90"
          >
            <a href={PHONE_HREF} data-ocid="nav.primary_button">
              <Phone className="w-4 h-4 mr-1.5" />
              Call Now
            </a>
          </Button>
        </nav>

        <button
          type="button"
          className={`md:hidden p-1.5 rounded transition-colors ${
            scrolled ? "text-foreground" : "text-white"
          }`}
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-border overflow-hidden"
          >
            <nav className="flex flex-col px-4 py-3 gap-3">
              {navLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="text-sm font-medium text-foreground hover:text-primary py-1"
                  onClick={() => setMenuOpen(false)}
                >
                  {l.label}
                </a>
              ))}
              <Button
                asChild
                size="sm"
                className="bg-primary text-primary-foreground w-full mt-1"
              >
                <a href={PHONE_HREF}>
                  <Phone className="w-4 h-4 mr-1.5" />
                  Call Now
                </a>
              </Button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* HERO */}
      <section
        data-ocid="hero.section"
        className="hero-gradient hero-pattern relative min-h-screen flex flex-col items-center justify-center text-center px-4 pt-20 pb-16"
      >
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-white/5 blur-3xl" />
          <div className="absolute bottom-0 -left-24 w-80 h-80 rounded-full bg-white/5 blur-3xl" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative z-10 max-w-4xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 bg-white/10 text-white/90 rounded-full px-4 py-1.5 text-sm font-medium mb-6 border border-white/20">
            <Star className="w-3.5 h-3.5 text-yellow-300 fill-yellow-300" />
            Trusted Pest Control Experts
            <Star className="w-3.5 h-3.5 text-yellow-300 fill-yellow-300" />
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-4">
            RAGHU PEST
            <br />
            <span className="text-gradient">CONTROL WORKS</span>
          </h1>

          <p className="text-white/80 text-lg md:text-xl max-w-2xl mx-auto mb-8">
            Your Trusted Partner for a Pest-Free Environment
          </p>

          <div className="flex items-center justify-center gap-3 mb-10">
            <div className="h-px w-12 bg-white/30" />
            <a
              href={PHONE_HREF}
              className="text-2xl md:text-3xl font-bold text-white tracking-wide hover:text-green-300 transition-colors"
            >
              📞 {PHONE}
            </a>
            <div className="h-px w-12 bg-white/30" />
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              data-ocid="hero.primary_button"
              className="bg-white text-primary hover:bg-white/90 font-semibold text-base px-8 shadow-lg"
            >
              <a href={PHONE_HREF}>
                <Phone className="w-5 h-5 mr-2" />
                Call Now
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              data-ocid="hero.secondary_button"
              className="border-white/50 text-white bg-white/10 hover:bg-white/20 font-semibold text-base px-8"
            >
              <a href="#services">
                View Services
                <ChevronDown className="w-4 h-4 ml-2" />
              </a>
            </Button>
          </div>
        </motion.div>

        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Number.POSITIVE_INFINITY, duration: 2 }}
          className="absolute bottom-8 text-white/50"
        >
          <ChevronDown className="w-6 h-6" />
        </motion.div>
      </section>

      {/* SERVICES */}
      <section
        id="services"
        data-ocid="services.section"
        className="py-20 px-4 bg-white"
      >
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-14"
          >
            <span className="inline-block text-primary font-semibold text-sm uppercase tracking-widest mb-3">
              What We Do
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
              Our Services
            </h2>
            <div className="section-divider w-24 mx-auto" />
            <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
              Comprehensive pest management solutions for every situation —
              homes, offices, and industries.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
          >
            {services.map((s, i) => {
              const Icon = s.icon;
              const ocid = `services.item.${i + 1}`;
              return (
                <motion.div key={s.title} variants={itemVariants}>
                  <Card
                    data-ocid={ocid}
                    className="card-hover border border-border h-full cursor-default group"
                  >
                    <CardContent className="p-6">
                      <div
                        className={`w-12 h-12 rounded-xl ${s.bg} ${s.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                      >
                        <Icon className="w-6 h-6" />
                      </div>
                      <h3 className="font-semibold text-foreground text-base mb-2 leading-snug">
                        {s.title}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {s.desc}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section
        id="why"
        data-ocid="why.section"
        className="py-20 px-4"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.96 0.02 145) 0%, oklch(0.98 0.01 145) 100%)",
        }}
      >
        <div className="container mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-14"
          >
            <span className="inline-block text-primary font-semibold text-sm uppercase tracking-widest mb-3">
              Our Advantage
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
              Why Choose Us
            </h2>
            <div className="section-divider w-24 mx-auto" />
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {whyChooseUs.map((item) => {
              const Icon = item.icon;
              return (
                <motion.div key={item.title} variants={itemVariants}>
                  <Card className="card-hover border-0 shadow-sm bg-white text-center h-full">
                    <CardContent className="p-8 flex flex-col items-center">
                      <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-5">
                        <Icon className="w-8 h-8 text-primary" />
                      </div>
                      <h3 className="font-bold text-foreground text-lg mb-2">
                        {item.title}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {item.desc}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        data-ocid="contact.section"
        className="hero-gradient hero-pattern py-24 px-4 text-center relative overflow-hidden"
      >
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-1/4 w-64 h-64 rounded-full bg-white/5 blur-3xl" />
          <div className="absolute bottom-0 left-1/4 w-80 h-80 rounded-full bg-white/5 blur-3xl" />
        </div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative z-10 max-w-2xl mx-auto"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Ready to Get Rid of Pests?
          </h2>
          <p className="text-white/70 text-lg mb-8">
            Contact us today for a free inspection
          </p>

          <div className="inline-flex items-center gap-3 bg-white/10 border border-white/20 rounded-2xl px-8 py-5 mb-8">
            <Phone className="w-7 h-7 text-green-300" />
            <a
              href={PHONE_HREF}
              className="text-3xl md:text-4xl font-bold text-white tracking-wide hover:text-green-300 transition-colors"
            >
              {PHONE}
            </a>
          </div>

          <div className="flex justify-center">
            <Button
              asChild
              size="lg"
              data-ocid="contact.primary_button"
              className="bg-white text-primary hover:bg-white/90 font-bold text-lg px-12 py-6 shadow-xl"
            >
              <a href={PHONE_HREF}>
                <Phone className="w-5 h-5 mr-2" />
                Call Now
              </a>
            </Button>
          </div>
        </motion.div>
      </section>

      {/* FOOTER */}
      <footer className="bg-foreground text-white/80 py-10 px-4">
        <div className="container mx-auto max-w-5xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <div className="flex items-center gap-2 justify-center md:justify-start mb-2">
                <Shield className="w-5 h-5 text-primary" />
                <span className="font-bold text-white text-lg">
                  RAGHU PEST CONTROL WORKS
                </span>
              </div>
              <p className="text-white/60 text-sm">
                Protecting Homes and Businesses Since Day One
              </p>
            </div>

            <div className="text-center">
              <p className="text-white/60 text-sm mb-1">Contact Us</p>
              <a
                href={PHONE_HREF}
                className="text-white font-semibold text-lg hover:text-green-300 transition-colors flex items-center gap-2 justify-center"
              >
                <Phone className="w-4 h-4" />
                {PHONE}
              </a>
            </div>
          </div>

          <div className="border-t border-white/10 mt-8 pt-6 flex flex-col md:flex-row items-center justify-between gap-2 text-sm text-white/40">
            <span>
              © {new Date().getFullYear()} RAGHU PEST CONTROL WORKS. All rights
              reserved.
            </span>
            <span>
              Built with ❤️ using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                className="hover:text-white/70 underline transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                caffeine.ai
              </a>
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
