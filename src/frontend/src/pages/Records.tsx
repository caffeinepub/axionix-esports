import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { DollarSign, Target, TrendingUp, Award } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

export default function Records() {
  const { ref: statsRef, isVisible: statsVisible } = useScrollAnimation();
  const { ref: tableRef, isVisible: tableVisible } = useScrollAnimation();

  const topStats = [
    {
      icon: DollarSign,
      label: 'Highest Tournament Winnings',
      value: '$500,000',
      subtitle: 'World Championship 2026',
    },
    {
      icon: Target,
      label: 'Best K/D Ratio',
      value: '2.47',
      subtitle: 'Team Average',
    },
    {
      icon: TrendingUp,
      label: 'Longest Win Streak',
      value: '23',
      subtitle: 'Consecutive Matches',
    },
    {
      icon: Award,
      label: 'MVP Awards',
      value: '18',
      subtitle: 'Total Team MVPs',
    },
  ];

  const playerStats = [
    { player: 'Phoenix', kd: '2.31', accuracy: '68%', headshot: '54%', clutches: '47' },
    { player: 'Shadow', kd: '2.47', accuracy: '72%', headshot: '61%', clutches: '52' },
    { player: 'Blaze', kd: '2.18', accuracy: '65%', headshot: '49%', clutches: '38' },
    { player: 'Vortex', kd: '1.89', accuracy: '63%', headshot: '45%', clutches: '41' },
    { player: 'Apex', kd: '2.25', accuracy: '70%', headshot: '58%', clutches: '44' },
    { player: 'Cipher', kd: '2.05', accuracy: '67%', headshot: '51%', clutches: '49' },
  ];

  return (
    <div className="min-h-screen bg-black py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="text-4xl md:text-6xl font-bold text-neon-blue glow-text mb-4">
            Records & Statistics
          </h1>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Breaking records and setting new standards in competitive gaming.
          </p>
        </div>

        {/* Top Stats */}
        <section ref={statsRef} className="mb-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {topStats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div
                  key={index}
                  className={`bg-gradient-to-br from-gray-900 to-black border border-neon-blue/20 rounded-lg p-6 hover:border-neon-blue hover:shadow-neon transition-all duration-500 ${
                    statsVisible ? 'animate-fade-in-up' : 'opacity-0'
                  }`}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <Icon className="w-10 h-10 text-neon-blue mb-4" />
                  <p className="text-3xl font-bold text-neon-blue mb-2">{stat.value}</p>
                  <p className="text-gray-300 font-semibold mb-1">{stat.label}</p>
                  <p className="text-gray-500 text-sm">{stat.subtitle}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Win Rate */}
        <section className="mb-20">
          <div className="bg-gradient-to-br from-gray-900 to-black border border-neon-blue/20 rounded-lg p-8 md:p-12">
            <h2 className="text-3xl font-bold text-neon-blue mb-8 text-center">
              Match Win Rate
            </h2>
            <div className="max-w-2xl mx-auto">
              <div className="text-center mb-6">
                <p className="text-7xl font-black text-neon-blue glow-text mb-2">78%</p>
                <p className="text-gray-400">Overall Win Rate</p>
              </div>
              <Progress value={78} className="h-4 mb-4" />
              <div className="grid grid-cols-3 gap-4 text-center mt-8">
                <div>
                  <p className="text-2xl font-bold text-neon-blue">342</p>
                  <p className="text-gray-400 text-sm">Wins</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-400">96</p>
                  <p className="text-gray-400 text-sm">Losses</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-500">438</p>
                  <p className="text-gray-400 text-sm">Total Matches</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Player Statistics Table */}
        <section ref={tableRef}>
          <h2 className="text-3xl font-bold text-neon-blue mb-8 text-center">
            Player Performance Stats
          </h2>
          <div
            className={`bg-gradient-to-br from-gray-900 to-black border border-neon-blue/20 rounded-lg overflow-hidden transition-all duration-500 ${
              tableVisible ? 'animate-fade-in-up' : 'opacity-0'
            }`}
          >
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-neon-blue/20 hover:bg-neon-blue/5">
                    <TableHead className="text-neon-blue font-bold">Player</TableHead>
                    <TableHead className="text-neon-blue font-bold">K/D Ratio</TableHead>
                    <TableHead className="text-neon-blue font-bold">Accuracy</TableHead>
                    <TableHead className="text-neon-blue font-bold">Headshot %</TableHead>
                    <TableHead className="text-neon-blue font-bold">Clutches</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {playerStats.map((stat, index) => (
                    <TableRow
                      key={index}
                      className="border-neon-blue/10 hover:bg-neon-blue/5 transition-colors"
                    >
                      <TableCell className="font-semibold text-gray-200">{stat.player}</TableCell>
                      <TableCell className="text-neon-blue font-bold">{stat.kd}</TableCell>
                      <TableCell className="text-gray-300">{stat.accuracy}</TableCell>
                      <TableCell className="text-gray-300">{stat.headshot}</TableCell>
                      <TableCell className="text-gray-300">{stat.clutches}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
