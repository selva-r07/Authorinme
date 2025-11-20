import React from 'react';
import Link from 'next/link';

const AuthorLandingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-orange-50">
      {/* Header */}
      <header className="py-5">
        <div className="max-w-7xl mx-auto px-5">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg flex items-center justify-center text-white text-lg">
              📖
            </div>
            <span className="text-xl font-semibold text-gray-800">Author in Me</span>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="text-center py-20 px-5">
        <div className="max-w-7xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-600 px-4 py-2 rounded-full text-sm font-medium mb-8">
            <span>✏️</span>
            <span>Professional Writing Platform</span>
          </div>
          
          <h1 className="text-6xl font-bold text-gray-800 mb-5 leading-tight">
            Craft Your Lit<span className="text-orange-500">erary</span><br />
            <span className="text-orange-500">Masterpiece</span>
          </h1>
          
          <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
            A sophisticated platform for authors to write, organize, and manage their books with elegance and precision.
          </p>
          
          <div className="flex gap-4 justify-center items-center flex-wrap">
            <Link href="/login" className="bg-gray-700 text-white px-8 py-3.5 rounded-lg font-semibold hover:bg-gray-800 hover:-translate-y-0.5 hover:shadow-lg transition-all">
              Start Writing
            </Link>
            <Link href="/login" className="text-gray-700 px-8 py-3.5 rounded-lg font-semibold hover:bg-gray-200 hover:-translate-y-0.5 hover:text-gray-900 transition-all">
              Sign In
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-4">
            <h2 className="text-5xl font-bold text-gray-800">Everything You Need to Write</h2>
          </div>
          
          <p className="text-center text-gray-600 text-lg mb-16">
            Powerful features designed for professional authors
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            {/* Feature Card 1 */}
            <div className="bg-white p-10 rounded-2xl shadow-sm border border-gray-100 hover:-translate-y-1 hover:shadow-xl transition-all">
              <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center text-2xl mb-5">
                📖
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3">Organize Books</h3>
              <p className="text-gray-600 text-base leading-relaxed">
                Keep all your literary works organized in one beautiful, intuitive dashboard.
              </p>
            </div>

            {/* Feature Card 2 */}
            <div className="bg-white p-10 rounded-2xl shadow-sm border border-gray-100 hover:-translate-y-1 hover:shadow-xl transition-all">
              <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center text-2xl mb-5">
                ✏️
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3">Write with Focus</h3>
              <p className="text-gray-600 text-base leading-relaxed">
                Distraction-free writing environment designed to keep you in the creative flow.
              </p>
            </div>

            {/* Feature Card 3 */}
            <div className="bg-white p-10 rounded-2xl shadow-sm border border-gray-100 hover:-translate-y-1 hover:shadow-xl transition-all">
              <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center text-2xl mb-5">
                ⚡
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3">Track Progress</h3>
              <p className="text-gray-600 text-base leading-relaxed">
                Monitor your writing journey and celebrate every milestone along the way.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="text-center py-16 px-5 pb-24">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-bold text-gray-800 mb-5">
            Ready to Begin Your Writing Journey?
          </h2>
          <p className="text-lg text-gray-600 mb-10">
            Join thousands of authors who trust BookSky with their creative works.
          </p>
          <button className="bg-gray-700 text-white px-10 py-4 rounded-lg text-lg font-semibold hover:bg-gray-800 hover:-translate-y-0.5 hover:shadow-lg transition-all">
            Get Started Free
          </button>
        </div>
      </section>
    </div>
  );
};

export default AuthorLandingPage;
