import PlayerCard from '@/components/PlayerCard';

export default function Players() {
  const players = [
    {
      photo: '/assets/generated/player-1.dim_400x400.png',
      name: 'Phoenix',
      role: 'IGL (In-Game Leader)',
      bio: 'Strategic mastermind with 8 years of competitive experience. Known for clutch calls and tactical brilliance.',
      achievements: [
        'World Championship MVP 2026',
        '3x Regional Champion',
        'Highest IQ Player Award 2025',
      ],
    },
    {
      photo: '/assets/generated/player-2.dim_400x400.png',
      name: 'Shadow',
      role: 'AWPer',
      bio: 'Elite sniper with unmatched precision. Holds the record for most AWP kills in a single tournament.',
      achievements: [
        'Best AWPer 2025',
        'Tournament MVP x2',
        '95% Headshot Accuracy',
      ],
    },
    {
      photo: '/assets/generated/player-3.dim_400x400.png',
      name: 'Blaze',
      role: 'Entry Fragger',
      bio: 'Aggressive entry specialist who opens up sites with explosive plays and fearless aggression.',
      achievements: [
        'Most Opening Kills 2026',
        'Rookie of the Year 2024',
        'International Cup Champion',
      ],
    },
    {
      photo: '/assets/generated/player-4.dim_400x400.png',
      name: 'Vortex',
      role: 'Support',
      bio: 'Versatile support player with exceptional game sense. The backbone of every successful strategy.',
      achievements: [
        'Best Support Player 2025',
        'Team Player Award x3',
        'Regional Finals Champion',
      ],
    },
    {
      photo: '/assets/generated/player-5.dim_400x400.png',
      name: 'Apex',
      role: 'Rifler',
      bio: 'Consistent rifler with incredible aim and positioning. Reliable in every situation.',
      achievements: [
        'Highest K/D Ratio 2026',
        'All-Star Team Selection',
        'Major Tournament Winner',
      ],
    },
    {
      photo: '/assets/generated/player-6.dim_400x400.png',
      name: 'Cipher',
      role: 'Flex',
      bio: 'Adaptable flex player who excels in multiple roles. The ultimate team player and strategist.',
      achievements: [
        'Most Versatile Player 2025',
        'Championship Winner x2',
        'Clutch Master Award',
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-black py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="text-4xl md:text-6xl font-bold text-neon-blue glow-text mb-4">
            Our Players
          </h1>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Meet the elite athletes who represent Axionix Esports on the global stage.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {players.map((player, index) => (
            <PlayerCard key={index} {...player} />
          ))}
        </div>
      </div>
    </div>
  );
}
