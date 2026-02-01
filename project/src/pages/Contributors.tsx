import { useEffect, useState } from 'react';
import { Trophy, Award, Star, Users, AlertCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { Profile, Problem, Volunteer } from '../types';

export function Contributors() {
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [problems, setProblems] = useState<Problem[]>([]);
  const [volunteers, setVolunteers] = useState<Volunteer[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const { data: profilesData } = await supabase
        .from('profiles')
        .select('*')
        .order('contribution_points', { ascending: false })
        .limit(10);

      const { data: problemsData } = await supabase
        .from('problems')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(10);

      const { data: volunteersData } = await supabase
        .from('volunteers')
        .select('*')
        .order('activities_participated', { ascending: false })
        .limit(10);

      setProfiles(profilesData || []);
      setProblems(problemsData || []);
      setVolunteers(volunteersData || []);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getRewardIcon = (level: string) => {
    if (level === 'Gold Cleaner') {
      return <Trophy className="w-8 h-8 text-yellow-500" />;
    } else if (level === 'Silver Cleaner') {
      return <Award className="w-8 h-8 text-gray-400" />;
    } else {
      return <Star className="w-8 h-8 text-orange-600" />;
    }
  };

  const getRewardColor = (level: string) => {
    if (level === 'Gold Cleaner') {
      return 'from-yellow-400 to-yellow-600';
    } else if (level === 'Silver Cleaner') {
      return 'from-gray-300 to-gray-500';
    } else {
      return 'from-orange-400 to-orange-600';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-green-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading contributors...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-blue-50">
      <section className="bg-gradient-to-r from-green-600 to-blue-600 text-white py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <Trophy className="w-20 h-20 mx-auto mb-6 text-yellow-300" />
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Contributors & Rewards
          </h1>
          <p className="text-xl md:text-2xl text-green-100">
            Your small effort creates a big impact
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-4">
          Reward System
        </h2>
        <p className="text-center text-gray-600 mb-12 text-lg">
          Earn points for every contribution and unlock higher reward levels
        </p>
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {[
            {
              level: 'Bronze Cleaner',
              points: '0-49 Points',
              icon: Star,
              color: 'from-orange-400 to-orange-600',
              benefits: ['Access to basic features', 'Community recognition', 'Digital certificate'],
            },
            {
              level: 'Silver Cleaner',
              points: '50-99 Points',
              icon: Award,
              color: 'from-gray-300 to-gray-500',
              benefits: ['Priority support', 'Featured on website', 'Special badge', 'Event invitations'],
            },
            {
              level: 'Gold Cleaner',
              points: '100+ Points',
              icon: Trophy,
              color: 'from-yellow-400 to-yellow-600',
              benefits: ['VIP status', 'Leadership opportunities', 'Exclusive rewards', 'Media recognition'],
            },
          ].map((reward, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all transform hover:-translate-y-2"
            >
              <div className={`bg-gradient-to-r ${reward.color} p-6 text-white text-center`}>
                <reward.icon className="w-16 h-16 mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-2">{reward.level}</h3>
                <p className="text-sm font-semibold">{reward.points}</p>
              </div>
              <div className="p-6">
                <h4 className="font-semibold text-gray-800 mb-3">Benefits:</h4>
                <ul className="space-y-2">
                  {reward.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex items-start space-x-2 text-sm text-gray-600">
                      <span className="text-green-600 mt-1">✓</span>
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-12">
            Top Contributors
          </h2>

          {profiles.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {profiles.map((profile, index) => (
                <div
                  key={profile.id}
                  className="bg-gradient-to-br from-green-50 to-blue-50 rounded-xl shadow-lg p-6 hover:shadow-2xl transition-all"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="bg-green-600 rounded-full w-12 h-12 flex items-center justify-center text-white font-bold text-lg">
                        {profile.full_name?.charAt(0) || profile.email.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="font-bold text-gray-800">
                          {profile.full_name || 'Anonymous'}
                        </p>
                        <p className="text-sm text-gray-500">{profile.contribution_points} points</p>
                      </div>
                    </div>
                    {getRewardIcon(profile.reward_level)}
                  </div>
                  <div className={`bg-gradient-to-r ${getRewardColor(profile.reward_level)} text-white px-4 py-2 rounded-lg text-center font-semibold`}>
                    {profile.reward_level}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center text-gray-500 py-12">
              <Users className="w-16 h-16 mx-auto mb-4 text-gray-400" />
              <p>No contributors yet. Be the first to make a difference!</p>
            </div>
          )}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-12">
          Recent Problem Reports
        </h2>

        {problems.length > 0 ? (
          <div className="space-y-4">
            {problems.map((problem) => (
              <div
                key={problem.id}
                className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <AlertCircle className="w-5 h-5 text-red-500" />
                      <span className="font-semibold text-gray-800">{problem.problem_type}</span>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          problem.status === 'Resolved'
                            ? 'bg-green-100 text-green-700'
                            : problem.status === 'Approved'
                            ? 'bg-blue-100 text-blue-700'
                            : 'bg-yellow-100 text-yellow-700'
                        }`}
                      >
                        {problem.status}
                      </span>
                    </div>
                    <p className="text-gray-600 mb-2">{problem.description}</p>
                    <p className="text-sm text-gray-500">
                      📍 {problem.location} • {new Date(problem.created_at).toLocaleDateString()}
                    </p>
                  </div>
                  {problem.photo_url && (
                    <img
                      src={problem.photo_url}
                      alt="Problem"
                      className="w-24 h-24 object-cover rounded-lg ml-4"
                    />
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center text-gray-500 py-12">
            <AlertCircle className="w-16 h-16 mx-auto mb-4 text-gray-400" />
            <p>No problems reported yet.</p>
          </div>
        )}
      </section>

      <section className="bg-gradient-to-r from-green-600 to-blue-600 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Want to Join Our Top Contributors?
          </h2>
          <p className="text-xl mb-8 text-green-100">
            Start reporting problems, join cleanup drives, and earn rewards!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/report"
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-green-600 rounded-lg font-semibold text-lg hover:bg-green-50 transition-all shadow-lg"
            >
              Report a Problem
            </a>
            <a
              href="/community"
              className="inline-flex items-center justify-center px-8 py-4 bg-green-700 text-white rounded-lg font-semibold text-lg hover:bg-green-800 transition-all shadow-lg"
            >
              Join as Volunteer
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
