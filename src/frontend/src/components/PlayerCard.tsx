import { useScrollAnimation } from '@/hooks/useScrollAnimation';

interface PlayerCardProps {
  photo: string;
  name: string;
  role: string;
  bio: string;
  achievements: string[];
}

export default function PlayerCard({ photo, name, role, bio, achievements }: PlayerCardProps) {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <div
      ref={ref}
      className={`group relative bg-gradient-to-b from-gray-900 to-black border border-neon-blue/20 rounded-lg overflow-hidden transition-all duration-500 hover:border-neon-blue hover:shadow-neon transform hover:scale-105 ${
        isVisible ? 'animate-fade-in-up' : 'opacity-0'
      }`}
    >
      <div className="aspect-square overflow-hidden">
        <img
          src={photo}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>
      <div className="p-6">
        <h3 className="text-2xl font-bold text-neon-blue mb-1">{name}</h3>
        <p className="text-sm text-gray-400 uppercase tracking-wider mb-3">{role}</p>
        <p className="text-gray-300 text-sm mb-4">{bio}</p>
        <div>
          <h4 className="text-xs font-semibold text-gray-400 uppercase mb-2">Achievements</h4>
          <ul className="space-y-1">
            {achievements.map((achievement, index) => (
              <li key={index} className="text-xs text-gray-400 flex items-start">
                <span className="text-neon-blue mr-2">▸</span>
                {achievement}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
