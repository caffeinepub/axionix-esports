import { useState } from 'react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const { ref: teamRef, isVisible: teamVisible } = useScrollAnimation();
  const { ref: tournamentRef, isVisible: tournamentVisible } = useScrollAnimation();
  const { ref: eventRef, isVisible: eventVisible } = useScrollAnimation();

  const teamPhotos = [
    { src: '/assets/generated/team-photo-1.dim_1200x800.png', title: 'Team Photo 2026' },
    { src: '/assets/generated/team-photo-2.dim_1200x800.png', title: 'Championship Victory' },
  ];

  const tournamentPhotos = [
    { src: '/assets/generated/tournament-photo-1.dim_1200x800.png', title: 'Tournament Arena' },
  ];

  const eventPhotos = [
    { src: '/assets/generated/event-photo-1.dim_1200x800.png', title: 'Intense Match Moment' },
    { src: '/assets/generated/event-photo-2.dim_1200x800.png', title: 'Arena Crowd' },
  ];

  return (
    <div className="min-h-screen bg-black py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="text-4xl md:text-6xl font-bold text-neon-blue glow-text mb-4">
            Gallery
          </h1>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Capturing our journey through championships and memorable moments.
          </p>
        </div>

        {/* Team Photos */}
        <section ref={teamRef} className="mb-16">
          <h2 className="text-3xl font-bold text-neon-blue mb-8">Team Photos</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {teamPhotos.map((photo, index) => (
              <div
                key={index}
                className={`group relative overflow-hidden rounded-lg border border-neon-blue/20 hover:border-neon-blue hover:shadow-neon transition-all duration-500 cursor-pointer ${
                  teamVisible ? 'animate-fade-in-up' : 'opacity-0'
                }`}
                style={{ animationDelay: `${index * 100}ms` }}
                onClick={() => setSelectedImage(photo.src)}
              >
                <div className="aspect-[3/2] overflow-hidden">
                  <img
                    src={photo.src}
                    alt={photo.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                  <p className="text-white font-semibold p-4">{photo.title}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Tournament Photos */}
        <section ref={tournamentRef} className="mb-16">
          <h2 className="text-3xl font-bold text-neon-blue mb-8">Tournament Photos</h2>
          <div className="grid grid-cols-1 gap-6">
            {tournamentPhotos.map((photo, index) => (
              <div
                key={index}
                className={`group relative overflow-hidden rounded-lg border border-neon-blue/20 hover:border-neon-blue hover:shadow-neon transition-all duration-500 cursor-pointer ${
                  tournamentVisible ? 'animate-fade-in-up' : 'opacity-0'
                }`}
                onClick={() => setSelectedImage(photo.src)}
              >
                <div className="aspect-[3/2] overflow-hidden">
                  <img
                    src={photo.src}
                    alt={photo.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                  <p className="text-white font-semibold p-4">{photo.title}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Gaming Event Highlights */}
        <section ref={eventRef}>
          <h2 className="text-3xl font-bold text-neon-blue mb-8">Gaming Event Highlights</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {eventPhotos.map((photo, index) => (
              <div
                key={index}
                className={`group relative overflow-hidden rounded-lg border border-neon-blue/20 hover:border-neon-blue hover:shadow-neon transition-all duration-500 cursor-pointer ${
                  eventVisible ? 'animate-fade-in-up' : 'opacity-0'
                }`}
                style={{ animationDelay: `${index * 100}ms` }}
                onClick={() => setSelectedImage(photo.src)}
              >
                <div className="aspect-[3/2] overflow-hidden">
                  <img
                    src={photo.src}
                    alt={photo.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                  <p className="text-white font-semibold p-4">{photo.title}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Image Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <img
            src={selectedImage}
            alt="Full size"
            className="max-w-full max-h-full object-contain"
          />
        </div>
      )}
    </div>
  );
}
