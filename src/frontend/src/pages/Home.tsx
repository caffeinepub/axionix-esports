import { useNavigate } from '@tanstack/react-router';
import GlowButton from '@/components/GlowButton';
import { Trophy, Users, Target, Award } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

export default function Home() {
  const navigate = useNavigate();
  const { ref: statsRef, isVisible: statsVisible } = useScrollAnimation();

  const stats = [
    { icon: Trophy, label: 'Tournament Wins', value: '47' },
    { icon: Users, label: 'Active Players', value: '24' },
    { icon: Target, label: 'Win Rate', value: '78%' },
    { icon: Award, label: 'Championships', value: '12' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section
        className="relative h-screen flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: 'url(/assets/generated/hero-bg.dim_1920x1080.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black"></div>
        <div className="relative z-10 text-center px-4 animate-fade-in">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-4 text-neon-blue glow-text-strong">
            AXIONIX ESPORTS
          </h1>
          <p className="text-xl md:text-3xl lg:text-4xl text-gray-300 mb-8 font-light tracking-wide">
            Dominating the Digital Arena
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <GlowButton variant="primary" onClick={() => navigate({ to: '/contact' })}>
              Join Us
            </GlowButton>
            <GlowButton variant="secondary" onClick={() => navigate({ to: '/contact' })}>
              Contact Us
            </GlowButton>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section ref={statsRef} className="py-20 bg-black">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-neon-blue glow-text">
            Team Highlights
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div
                  key={index}
                  className={`bg-gradient-to-br from-gray-900 to-black border border-neon-blue/20 rounded-lg p-6 text-center transition-all duration-500 hover:border-neon-blue hover:shadow-neon transform hover:scale-105 ${
                    statsVisible ? 'animate-fade-in-up' : 'opacity-0'
                  }`}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <Icon className="w-12 h-12 mx-auto mb-4 text-neon-blue" />
                  <p className="text-4xl font-bold text-neon-blue mb-2">{stat.value}</p>
                  <p className="text-gray-400 uppercase text-sm tracking-wider">{stat.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Achievements Preview */}
      <section className="py-20 bg-gradient-to-b from-black to-gray-900">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-neon-blue glow-text">
            Recent Achievements
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: 'World Championship 2026', place: '1st Place', prize: '$500,000' },
              { title: 'Regional Finals 2026', place: '1st Place', prize: '$150,000' },
              { title: 'International Cup 2025', place: '2nd Place', prize: '$200,000' },
            ].map((achievement, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-900 to-black border border-neon-blue/20 rounded-lg p-6 hover:border-neon-blue hover:shadow-neon transition-all duration-300"
              >
                <h3 className="text-xl font-bold text-neon-blue mb-2">{achievement.title}</h3>
                <p className="text-gray-300 mb-1">{achievement.place}</p>
                <p className="text-gray-400 text-sm">{achievement.prize}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
