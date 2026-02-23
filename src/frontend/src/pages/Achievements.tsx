import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Trophy } from 'lucide-react';

export default function Achievements() {
  const { ref: trophyRef, isVisible: trophyVisible } = useScrollAnimation();
  const { ref: yearRef, isVisible: yearVisible } = useScrollAnimation();

  const trophies = [
    {
      image: '/assets/generated/trophy-1.dim_300x400.png',
      title: 'World Championship',
      year: '2026',
    },
    {
      image: '/assets/generated/trophy-2.dim_300x400.png',
      title: 'Regional Finals',
      year: '2026',
    },
    {
      image: '/assets/generated/trophy-3.dim_300x400.png',
      title: 'International Cup',
      year: '2025',
    },
  ];

  const achievementsByYear = [
    {
      year: '2026',
      achievements: [
        { tournament: 'World Championship', placement: '1st Place', prize: '$500,000' },
        { tournament: 'Regional Finals', placement: '1st Place', prize: '$150,000' },
        { tournament: 'Spring Invitational', placement: '2nd Place', prize: '$75,000' },
        { tournament: 'Masters Tournament', placement: '1st Place', prize: '$200,000' },
      ],
    },
    {
      year: '2025',
      achievements: [
        { tournament: 'International Cup', placement: '2nd Place', prize: '$200,000' },
        { tournament: 'Summer Championship', placement: '1st Place', prize: '$300,000' },
        { tournament: 'Global Series Finals', placement: '3rd Place', prize: '$100,000' },
        { tournament: 'Regional Qualifiers', placement: '1st Place', prize: '$50,000' },
      ],
    },
    {
      year: '2024',
      achievements: [
        { tournament: 'Winter Invitational', placement: '1st Place', prize: '$250,000' },
        { tournament: 'Pro League Season 4', placement: '2nd Place', prize: '$125,000' },
        { tournament: 'Continental Championship', placement: '1st Place', prize: '$175,000' },
        { tournament: 'Autumn Classic', placement: '3rd Place', prize: '$60,000' },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-black py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="text-4xl md:text-6xl font-bold text-neon-blue glow-text mb-4">
            Achievements
          </h1>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            A legacy of excellence and championship victories.
          </p>
        </div>

        {/* Tournament Wins */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-neon-blue mb-8 text-center">
            Major Tournament Wins
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Total Tournaments Won', value: '47', icon: Trophy },
              { title: 'Championship Titles', value: '12', icon: Trophy },
              { title: 'Total Prize Money', value: '$3.2M', icon: Trophy },
            ].map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div
                  key={index}
                  className="bg-gradient-to-br from-gray-900 to-black border border-neon-blue/20 rounded-lg p-8 text-center hover:border-neon-blue hover:shadow-neon transition-all duration-300"
                >
                  <Icon className="w-12 h-12 mx-auto mb-4 text-neon-blue" />
                  <p className="text-4xl font-bold text-neon-blue mb-2">{stat.value}</p>
                  <p className="text-gray-400 uppercase text-sm tracking-wider">{stat.title}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Trophy Gallery */}
        <section ref={trophyRef} className="mb-20">
          <h2 className="text-3xl font-bold text-neon-blue mb-8 text-center">Trophy Gallery</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {trophies.map((trophy, index) => (
              <div
                key={index}
                className={`bg-gradient-to-br from-gray-900 to-black border border-neon-blue/20 rounded-lg p-6 hover:border-neon-blue hover:shadow-neon transition-all duration-500 ${
                  trophyVisible ? 'animate-fade-in-up' : 'opacity-0'
                }`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="aspect-[3/4] mb-4 overflow-hidden rounded-lg">
                  <img
                    src={trophy.image}
                    alt={trophy.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-xl font-bold text-neon-blue mb-1">{trophy.title}</h3>
                <p className="text-gray-400">{trophy.year}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Year-wise Achievements */}
        <section ref={yearRef}>
          <h2 className="text-3xl font-bold text-neon-blue mb-8 text-center">
            Year-wise Achievements
          </h2>
          <div className="space-y-8">
            {achievementsByYear.map((yearData, yearIndex) => (
              <div
                key={yearData.year}
                className={`bg-gradient-to-br from-gray-900 to-black border border-neon-blue/20 rounded-lg p-6 md:p-8 transition-all duration-500 ${
                  yearVisible ? 'animate-fade-in-up' : 'opacity-0'
                }`}
                style={{ animationDelay: `${yearIndex * 100}ms` }}
              >
                <h3 className="text-2xl font-bold text-neon-blue mb-6">{yearData.year}</h3>
                <div className="space-y-4">
                  {yearData.achievements.map((achievement, index) => (
                    <div
                      key={index}
                      className="flex flex-col md:flex-row md:items-center md:justify-between p-4 bg-black/50 rounded-lg border border-neon-blue/10 hover:border-neon-blue/30 transition-colors duration-300"
                    >
                      <div className="mb-2 md:mb-0">
                        <h4 className="text-lg font-semibold text-gray-200">
                          {achievement.tournament}
                        </h4>
                        <p className="text-sm text-gray-400">{achievement.placement}</p>
                      </div>
                      <p className="text-neon-blue font-bold">{achievement.prize}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
