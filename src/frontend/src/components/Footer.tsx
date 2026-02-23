import { SiInstagram, SiYoutube, SiDiscord } from 'react-icons/si';
import { Heart } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const appIdentifier = typeof window !== 'undefined' ? window.location.hostname : 'axionix-esports';

  return (
    <footer className="bg-black border-t border-neon-blue/20 py-8 mt-auto">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center space-y-4">
          <div className="flex items-center space-x-6">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-neon-blue transition-colors duration-300"
              aria-label="Instagram"
            >
              <SiInstagram size={24} />
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-neon-blue transition-colors duration-300"
              aria-label="YouTube"
            >
              <SiYoutube size={24} />
            </a>
            <a
              href="https://discord.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-neon-blue transition-colors duration-300"
              aria-label="Discord"
            >
              <SiDiscord size={24} />
            </a>
          </div>
          <p className="text-gray-400 text-sm text-center">
            © {currentYear} Axionix Esports. All Rights Reserved.
          </p>
          <p className="text-gray-500 text-xs text-center flex items-center gap-1">
            Built with <Heart size={12} className="text-neon-blue fill-neon-blue" /> using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(appIdentifier)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-neon-blue hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
