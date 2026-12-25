import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Navigation from '@/sections/Navigation';
import Footer from '@/sections/Footer';

const links = [
  { to: '/cxo-advisor', label: 'CxO Advisor', body: 'How we work through the decisions owners and CFOs face.' },
  { to: '/#books', label: 'Books', body: 'The SMB CxO Playbooks and more.' },
  { to: '/#blog', label: 'Blog', body: 'Advisory letters, research and articles.' },
];

// Shown for any address the site doesn't have. Netlify answers those with the
// single-page app, so without this route the visitor sees an empty page.
const NotFound = () => {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'Page not found | FACTS Consulting';
    const robots = document.createElement('meta');
    robots.name = 'robots';
    robots.content = 'noindex';
    document.head.appendChild(robots);
    return () => {
      document.title = previousTitle;
      robots.remove();
    };
  }, []);

  return (
    <div className="min-h-screen bg-light-bg">
      <Navigation />

      <main className="pb-24">
        {/* Dark band runs behind the transparent menu so its white text stays readable */}
        <div className="relative bg-dark-blue pt-40 pb-16 mb-12">
          <div className="absolute inset-0 bg-gradient-to-br from-dark-blue via-navy to-dark-blue" />
          <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 max-w-4xl">
              We can't find that page
            </h1>
            <p className="text-text-secondary text-lg max-w-3xl leading-relaxed mb-8">
              It may have moved when we rebuilt the site, or the address may have a typo.
            </p>
            <Link
              to="/"
              className="inline-flex items-center rounded-lg bg-accent-gold px-6 py-3 font-semibold text-dark-blue hover:opacity-90 transition-opacity"
            >
              Go to the home page
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 grid sm:grid-cols-3 gap-6">
          {links.map((link) => (
            <a key={link.to} href={link.to} className="block bg-white rounded-2xl shadow-card p-6 hover:shadow-lg transition-shadow">
              <h2 className="text-xl font-bold text-dark-blue mb-2">{link.label}</h2>
              <p className="text-gray-600">{link.body}</p>
            </a>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default NotFound;
