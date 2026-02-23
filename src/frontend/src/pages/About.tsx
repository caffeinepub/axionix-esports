import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Target, Eye, Calendar, User } from 'lucide-react';

export default function About() {
  const { ref: missionRef, isVisible: missionVisible } = useScrollAnimation();
  const { ref: founderRef, isVisible: founderVisible } = useScrollAnimation();

  return (
    <div className="min-h-screen bg-black py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="text-4xl md:text-6xl font-bold text-neon-blue glow-text mb-4">
            About Axionix Esports
          </h1>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Building champions, creating legends, and dominating the competitive gaming scene since 2020.
          </p>
        </div>

        {/* Organization Introduction */}
        <div className="mb-16">
          <div className="bg-gradient-to-br from-gray-900 to-black border border-neon-blue/20 rounded-lg p-8 md:p-12">
            <h2 className="text-3xl font-bold text-neon-blue mb-6">Who We Are</h2>
            <p className="text-gray-300 text-lg leading-relaxed mb-4">
              Axionix Esports is a premier professional gaming organization dedicated to excellence in competitive esports. 
              We bring together the world's most talented players, providing them with cutting-edge resources, training facilities, 
              and support to compete at the highest level.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              Our teams compete across multiple titles, consistently achieving top placements in international tournaments. 
              With a focus on player development, strategic innovation, and community engagement, we're shaping the future of esports.
            </p>
          </div>
        </div>

        {/* Mission & Vision */}
        <div ref={missionRef} className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          <div
            className={`bg-gradient-to-br from-gray-900 to-black border border-neon-blue/20 rounded-lg p-8 transition-all duration-500 hover:border-neon-blue hover:shadow-neon ${
              missionVisible ? 'animate-fade-in-up' : 'opacity-0'
            }`}
          >
            <Target className="w-12 h-12 text-neon-blue mb-4" />
            <h3 className="text-2xl font-bold text-neon-blue mb-4">Our Mission</h3>
            <p className="text-gray-300 leading-relaxed">
              To cultivate world-class esports talent and create an environment where players can reach their full potential. 
              We strive to set new standards in competitive gaming through dedication, innovation, and unwavering commitment to excellence.
            </p>
          </div>
          <div
            className={`bg-gradient-to-br from-gray-900 to-black border border-neon-blue/20 rounded-lg p-8 transition-all duration-500 hover:border-neon-blue hover:shadow-neon ${
              missionVisible ? 'animate-fade-in-up' : 'opacity-0'
            }`}
            style={{ animationDelay: '100ms' }}
          >
            <Eye className="w-12 h-12 text-neon-blue mb-4" />
            <h3 className="text-2xl font-bold text-neon-blue mb-4">Our Vision</h3>
            <p className="text-gray-300 leading-relaxed">
              To become the most respected and successful esports organization globally, inspiring the next generation of gamers 
              and elevating competitive gaming to unprecedented heights. We envision a future where Axionix is synonymous with championship excellence.
            </p>
          </div>
        </div>

        {/* Founded Year */}
        <div className="mb-16">
          <div className="bg-gradient-to-br from-gray-900 to-black border border-neon-blue/20 rounded-lg p-8 text-center">
            <Calendar className="w-16 h-16 text-neon-blue mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-neon-blue mb-2">Founded</h3>
            <p className="text-5xl font-black text-neon-blue glow-text">2020</p>
            <p className="text-gray-400 mt-4">Six years of competitive excellence</p>
          </div>
        </div>

        {/* Founder Message */}
        <div
          ref={founderRef}
          className={`bg-gradient-to-br from-gray-900 to-black border border-neon-blue/20 rounded-lg p-8 md:p-12 transition-all duration-500 ${
            founderVisible ? 'animate-fade-in-up' : 'opacity-0'
          }`}
        >
          <User className="w-12 h-12 text-neon-blue mb-6" />
          <h3 className="text-2xl font-bold text-neon-blue mb-4">Message from Our Founder</h3>
          <blockquote className="text-gray-300 text-lg leading-relaxed italic border-l-4 border-neon-blue pl-6">
            "When I founded Axionix Esports in 2020, I had a simple vision: to create an organization where talent meets opportunity, 
            and passion transforms into championship victories. Today, I'm proud to see our teams competing at the highest level, 
            our players achieving their dreams, and our community growing stronger every day. This is just the beginning. 
            Together, we will continue to push boundaries, break records, and dominate the digital arena."
          </blockquote>
          <p className="text-neon-blue font-semibold mt-6">— Alex Chen, Founder & CEO</p>
        </div>
      </div>
    </div>
  );
}
