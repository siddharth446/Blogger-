import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useState } from 'react';

/**
 * Contact Page
 * Design: Elegant Professional
 * Features: Contact form, contact info, social links
 */

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Reset form
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-primary text-white py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl">
              <h1 className="font-display text-5xl md:text-6xl mb-6">
                Get in Touch
              </h1>
              <p className="font-serif text-xl text-white/90 leading-relaxed">
                Have questions or suggestions? We'd love to hear from you. Contact us anytime.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Content */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              {/* Contact Info */}
              <div className="lg:col-span-1">
                <div className="space-y-8">
                  {/* Email */}
                  <div className="bg-white rounded-xl p-8 border border-border hover:border-accent transition-colors">
                    <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                      <Mail className="text-accent" size={24} />
                    </div>
                    <h3 className="font-display text-xl text-primary mb-2">Email</h3>
                    <p className="font-serif text-foreground/70 mb-3">
                      Send us an email anytime
                    </p>
                    <a href="mailto:info@paisakamaoguide.com" className="text-accent hover:text-accent/80 font-serif font-semibold">
                      info@paisakamaoguide.com
                    </a>
                  </div>

                  {/* Phone */}
                  <div className="bg-white rounded-xl p-8 border border-border hover:border-accent transition-colors">
                    <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                      <Phone className="text-accent" size={24} />
                    </div>
                    <h3 className="font-display text-xl text-primary mb-2">Phone</h3>
                    <p className="font-serif text-foreground/70 mb-3">
                      Call us during business hours
                    </p>
                    <a href="tel:+91XXXXXXXXXX" className="text-accent hover:text-accent/80 font-serif font-semibold">
                      +91 XXXX-XXXX-XX
                    </a>
                  </div>

                  {/* Location */}
                  <div className="bg-white rounded-xl p-8 border border-border hover:border-accent transition-colors">
                    <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                      <MapPin className="text-accent" size={24} />
                    </div>
                    <h3 className="font-display text-xl text-primary mb-2">Location</h3>
                    <p className="font-serif text-foreground/70">
                      India
                    </p>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <div className="lg:col-span-2">
                <div className="bg-white rounded-xl p-8 md:p-12 border border-border">
                  <h2 className="font-display text-3xl text-primary mb-8">Send us a Message</h2>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Name */}
                    <div>
                      <label htmlFor="name" className="block font-serif font-semibold text-foreground mb-2">
                        Full Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent font-serif"
                        placeholder="Your name"
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label htmlFor="email" className="block font-serif font-semibold text-foreground mb-2">
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent font-serif"
                        placeholder="your@email.com"
                      />
                    </div>

                    {/* Subject */}
                    <div>
                      <label htmlFor="subject" className="block font-serif font-semibold text-foreground mb-2">
                        Subject
                      </label>
                      <input
                        type="text"
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent font-serif"
                        placeholder="What is this about?"
                      />
                    </div>

                    {/* Message */}
                    <div>
                      <label htmlFor="message" className="block font-serif font-semibold text-foreground mb-2">
                        Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={6}
                        className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent font-serif resize-none"
                        placeholder="Your message..."
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      className="w-full px-6 py-3 bg-accent text-white rounded-lg hover:bg-accent/90 transition-colors font-serif font-semibold flex items-center justify-center gap-2"
                    >
                      <Send size={20} /> Send Message
                    </button>
                  </form>

                  <p className="font-serif text-sm text-foreground/70 mt-6 text-center">
                    We'll get back to you as soon as possible. Thank you for reaching out!
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 md:py-24 bg-secondary-bg">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="font-display text-4xl text-primary mb-4">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="max-w-3xl mx-auto space-y-6">
              {[
                {
                  q: 'How often do you publish new articles?',
                  a: 'We publish new articles every week covering different aspects of personal finance, investments, and online earning methods.'
                },
                {
                  q: 'Is the information on your website accurate?',
                  a: 'Yes, all our content is based on latest market data, SEBI reports, and expert analysis. We update information regularly to ensure accuracy.'
                },
                {
                  q: 'Can I use your content on my website?',
                  a: 'Please contact us for content licensing inquiries. We maintain strict copyright policies.'
                },
                {
                  q: 'Do you provide personal financial advice?',
                  a: 'We provide general information and guidance. For personalized financial advice, please consult a certified financial advisor.'
                }
              ].map((faq, index) => (
                <div key={index} className="bg-white rounded-xl p-8 border border-border">
                  <h3 className="font-display text-lg text-primary mb-3">{faq.q}</h3>
                  <p className="font-serif text-foreground/70">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
