import { CheckCircle, Users, Target, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

/**
 * About Page
 * Design: Elegant Professional
 * Features: Mission, values, team, achievements
 */

export default function About() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-primary text-white py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl">
              <h1 className="font-display text-5xl md:text-6xl mb-6">
                About PaisaKamaoGuide
              </h1>
              <p className="font-serif text-xl text-white/90 leading-relaxed">
                Your trusted resource for personal finance, investment strategies, and online earning methods tailored for the Indian audience.
              </p>
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="font-display text-4xl text-primary mb-6">
                  Our Mission
                </h2>
                <p className="font-serif text-lg text-foreground/80 mb-6 leading-relaxed">
                  We believe that financial literacy should be accessible to everyone. Our mission is to empower Indians with accurate, practical, and actionable information about personal finance, investments, and online earning opportunities.
                </p>
                <p className="font-serif text-lg text-foreground/80 mb-6 leading-relaxed">
                  Through our comprehensive guides, detailed analysis, and expert insights, we help you make informed financial decisions that align with your goals and risk profile.
                </p>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="text-accent flex-shrink-0 mt-1" size={24} />
                    <div>
                      <h3 className="font-display text-lg text-primary">Accurate Information</h3>
                      <p className="font-serif text-foreground/70">Data-backed insights from trusted sources</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="text-accent flex-shrink-0 mt-1" size={24} />
                    <div>
                      <h3 className="font-display text-lg text-primary">Simple Language</h3>
                      <p className="font-serif text-foreground/70">Complex concepts explained in Hindi and English</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="text-accent flex-shrink-0 mt-1" size={24} />
                    <div>
                      <h3 className="font-display text-lg text-primary">Practical Advice</h3>
                      <p className="font-serif text-foreground/70">Actionable strategies you can implement today</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-secondary-bg rounded-xl p-8 h-96 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-24 h-24 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Target className="text-accent" size={48} />
                  </div>
                  <h3 className="font-display text-2xl text-primary">Building Financial Freedom</h3>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-16 md:py-24 bg-secondary-bg">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="font-display text-4xl text-primary mb-4">
                Our Core Values
              </h2>
              <p className="font-serif text-lg text-foreground/70 max-w-2xl mx-auto">
                These principles guide everything we do
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { icon: Award, title: 'Excellence', desc: 'High-quality, well-researched content' },
                { icon: Users, title: 'Accessibility', desc: 'Financial knowledge for everyone' },
                { icon: CheckCircle, title: 'Transparency', desc: 'Honest, unbiased information' },
                { icon: Target, title: 'Empowerment', desc: 'Help you achieve financial goals' }
              ].map((value, index) => {
                const Icon = value.icon;
                return (
                  <div key={index} className="bg-white rounded-xl p-8 text-center">
                    <div className="w-16 h-16 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-6">
                      <Icon className="text-accent" size={32} />
                    </div>
                    <h3 className="font-display text-xl text-primary mb-3">{value.title}</h3>
                    <p className="font-serif text-foreground/70">{value.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="font-display text-4xl text-primary mb-4">
                Why Choose PaisaKamaoGuide?
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  title: 'Expert Research',
                  desc: 'Our articles are based on latest market data, SEBI reports, and expert analysis'
                },
                {
                  title: 'Indian Focus',
                  desc: 'Content specifically tailored for Indian investors with local insights'
                },
                {
                  title: 'Regular Updates',
                  desc: 'Stay updated with latest trends, fund performance, and market changes'
                },
                {
                  title: 'Bilingual Content',
                  desc: 'Read in Hindi or English - whatever is comfortable for you'
                },
                {
                  title: 'No Sponsored Content',
                  desc: 'Independent analysis without any conflicts of interest'
                },
                {
                  title: 'Community Support',
                  desc: 'Join thousands of readers on their financial journey'
                }
              ].map((item, index) => (
                <div key={index} className="bg-white rounded-xl p-8 border border-border hover:border-accent transition-colors">
                  <h3 className="font-display text-xl text-primary mb-3">{item.title}</h3>
                  <p className="font-serif text-foreground/70">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 bg-primary text-white">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="font-display text-4xl md:text-5xl mb-6">
                Ready to Start Your Financial Journey?
              </h2>
              <p className="font-serif text-lg text-white/90 mb-8 leading-relaxed">
                Subscribe to our newsletter and get weekly tips on personal finance, investment strategies, and online earning methods.
              </p>
              <Button
                className="bg-accent hover:bg-accent/90 text-white font-serif text-base px-8 py-6 h-auto"
              >
                Subscribe Now
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
