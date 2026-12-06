import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

const portalSections = [
  {
    title: 'Services & Information',
    description:
      'Browse local public services, programs, and citizen guidance across categories.',
    to: '/services',
  },
  {
    title: 'Government & Transparency',
    description:
      'Explore local government structure, public consultations, and reference records.',
    to: '/government',
  },
  {
    title: '2027 Budget',
    description:
      'View budget information and civic reference materials for Lipa City.',
    to: '/2027-budget',
  },
  {
    title: 'Hotlines & Public Safety',
    description: 'Access emergency hotlines and safety resources quickly.',
    to: '/hotlines',
  },
];

const About: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <SEO
        title="About Better Lipa | Community Portal"
        description="Learn about Better Lipa, a community-run portal organizing civic information and services for Lipa City."
      />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <section className="bg-white border border-gray-200 rounded-xl p-6 sm:p-8 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary-600 mb-2">
            Community Portal · Lipa City
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
            About Better Lipa
          </h1>
          <p className="text-gray-700 leading-relaxed mb-4">
            Better Lipa is a community-run portal designed to organize local
            information, public service directories, budget references, and
            community resources in one accessible place for Lipa City residents,
            businesses, and visitors.
          </p>
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 text-sm text-amber-900">
            <strong>Disclaimer:</strong> This portal is an independent,
            community-maintained resource and is not an official government
            website. Always verify official requirements, schedules, and filings
            directly with the relevant agency or local office.
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {portalSections.map(item => (
            <Link
              key={item.to}
              to={item.to}
              className="block bg-white border border-gray-200 rounded-xl p-6 hover:border-primary-400 hover:shadow-md transition-all"
            >
              <h2 className="text-lg font-semibold text-gray-900 mb-2">
                {item.title}
              </h2>
              <p className="text-sm text-gray-600 leading-relaxed">
                {item.description}
              </p>
            </Link>
          ))}
        </section>

        <section className="bg-white border border-gray-200 rounded-xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">
              Feedback & Contributions
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              Spot outdated details or want to help improve local civic
              information?
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/contact"
              className="px-4 py-2 rounded-lg text-sm font-medium bg-primary-600 text-white hover:bg-primary-700 transition-colors"
            >
              Contact Us
            </Link>
            <Link
              to="/accessibility"
              className="px-4 py-2 rounded-lg text-sm font-medium border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors"
            >
              Accessibility
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;
