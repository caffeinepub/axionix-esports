import { useState } from 'react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Mail, Phone } from 'lucide-react';
import { SiInstagram, SiYoutube, SiDiscord } from 'react-icons/si';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import GlowButton from '@/components/GlowButton';
import { useAddContact } from '@/hooks/useQueries';
import { toast } from 'sonner';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const { ref: formRef, isVisible: formVisible } = useScrollAnimation();
  const addContactMutation = useAddContact();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !message.trim()) {
      toast.error('Please fill in all fields');
      return;
    }

    try {
      await addContactMutation.mutateAsync({ name, email, message });
      toast.success('Message sent successfully! We\'ll get back to you soon.');
      setName('');
      setEmail('');
      setMessage('');
    } catch (error) {
      toast.error('Failed to send message. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-black py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="text-4xl md:text-6xl font-bold text-neon-blue glow-text mb-4">
            Contact Us
          </h1>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Get in touch with us. We'd love to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div
            ref={formRef}
            className={`transition-all duration-500 ${
              formVisible ? 'animate-fade-in-up' : 'opacity-0'
            }`}
          >
            <div className="bg-gradient-to-br from-gray-900 to-black border border-neon-blue/20 rounded-lg p-8">
              <h2 className="text-2xl font-bold text-neon-blue mb-6">Send us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="name" className="text-gray-300 mb-2 block">
                    Name
                  </Label>
                  <Input
                    id="name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="bg-black border-neon-blue/30 text-white focus:border-neon-blue"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="email" className="text-gray-300 mb-2 block">
                    Email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your.email@example.com"
                    className="bg-black border-neon-blue/30 text-white focus:border-neon-blue"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="message" className="text-gray-300 mb-2 block">
                    Message
                  </Label>
                  <Textarea
                    id="message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us what's on your mind..."
                    rows={6}
                    className="bg-black border-neon-blue/30 text-white focus:border-neon-blue resize-none"
                    required
                  />
                </div>
                <GlowButton
                  type="submit"
                  variant="primary"
                  className="w-full"
                  disabled={addContactMutation.isPending}
                >
                  {addContactMutation.isPending ? 'Sending...' : 'Send Message'}
                </GlowButton>
              </form>
            </div>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            <div className="bg-gradient-to-br from-gray-900 to-black border border-neon-blue/20 rounded-lg p-8">
              <h2 className="text-2xl font-bold text-neon-blue mb-6">Contact Information</h2>
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <Mail className="w-6 h-6 text-neon-blue" />
                  <div>
                    <p className="text-gray-400 text-sm">Email</p>
                    <p className="text-white">contact@axionixesports.com</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <Phone className="w-6 h-6 text-neon-blue" />
                  <div>
                    <p className="text-gray-400 text-sm">Phone</p>
                    <p className="text-white">+1 (555) 123-4567</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-gray-900 to-black border border-neon-blue/20 rounded-lg p-8">
              <h2 className="text-2xl font-bold text-neon-blue mb-6">Follow Us</h2>
              <div className="flex space-x-6">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-neon-blue transition-colors duration-300 transform hover:scale-110"
                  aria-label="Instagram"
                >
                  <SiInstagram size={32} />
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-neon-blue transition-colors duration-300 transform hover:scale-110"
                  aria-label="YouTube"
                >
                  <SiYoutube size={32} />
                </a>
                <a
                  href="https://discord.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-neon-blue transition-colors duration-300 transform hover:scale-110"
                  aria-label="Discord"
                >
                  <SiDiscord size={32} />
                </a>
              </div>
            </div>

            <div className="bg-gradient-to-br from-gray-900 to-black border border-neon-blue/20 rounded-lg p-8">
              <h2 className="text-2xl font-bold text-neon-blue mb-4">Join Our Team</h2>
              <p className="text-gray-300 mb-4">
                Are you a talented player looking to compete at the highest level? We're always
                looking for exceptional talent to join Axionix Esports.
              </p>
              <p className="text-gray-400 text-sm">
                Send your application and highlight reel to: recruitment@axionixesports.com
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
