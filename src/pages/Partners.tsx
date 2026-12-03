import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import Navigation from '@/sections/Navigation';
import Footer from '@/sections/Footer';

type Partner = {
  name: string;
  logo: string;
  url: string;
  urlLabel: string;
  contact?: string;
  description: string[];
};

const partners: Partner[] = [
  {
    name: 'StreamKernel',
    logo: '/images/partners/streamkernel-logo.webp',
    url: 'https://streamkernel.io',
    urlLabel: 'streamkernel.io',
    contact: 'Steve Lopez, CEO',
    description: [
      'StreamKernel checks a proposed payout against policy and can hold it for a named reviewer before it reaches the payment processor. Its demonstration runs against a simulated processor; connecting it to a live ERP or processor would be pilot work.',
      'For finance teams automating payables and payouts, it addresses a question we raise often in our own work: who approved this action, and can you show it?',
    ],
  },
];

const Partners = () => (
  <div className="min-h-screen bg-light-bg">
    <Navigation />

    <main className="pt-24 pb-24">
      <div className="relative bg-dark-blue py-16 mb-12">
        <div className="absolute inset-0 bg-gradient-to-br from-dark-blue via-navy to-dark-blue" />
        <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <Link
              to="/"
              className="inline-flex items-center text-text-secondary hover:text-accent-gold transition-colors mb-6"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Link>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 max-w-4xl">Partners</h1>
            <p className="text-text-secondary text-lg max-w-3xl leading-relaxed">
              Firms we know and refer clients to when the work calls for their expertise.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {partners.map((partner, index) => (
          <motion.section
            key={partner.name}
            id={partner.name.toLowerCase().replace(/\s+/g, '-')}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="bg-white rounded-2xl shadow-card p-6 sm:p-8 grid md:grid-cols-[280px_1fr] gap-8 items-start"
          >
            <a href={partner.url} target="_blank" rel="noopener" className="block">
              <img
                src={partner.logo}
                alt={`${partner.name} logo`}
                width={820}
                height={226}
                className="w-full max-w-[280px] h-auto"
              />
            </a>

            <div>
              <h2 className="text-2xl font-bold text-dark-blue">{partner.name}</h2>
              {partner.contact && (
                <p className="text-accent-gold text-sm font-medium tracking-wider uppercase mt-1 mb-5">
                  Contact: {partner.contact}
                </p>
              )}
              {partner.description.map((paragraph) => (
                <p key={paragraph.slice(0, 40)} className="mb-4 text-gray-700 leading-relaxed">
                  {paragraph}
                </p>
              ))}
              <a
                href={partner.url}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-2 text-dark-blue font-medium hover:text-accent-gold transition-colors"
              >
                Visit {partner.urlLabel}
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </motion.section>
        ))}
      </div>
    </main>

    <Footer />
  </div>
);

export default Partners;
