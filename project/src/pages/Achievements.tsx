import { useEffect, useState } from 'react';
import { Trophy, Users, Trash2, MapPin, TrendingUp } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { Achievement } from '../types';

export function Achievements() {
  const [achievements, setAchievements] = useState<Achievement | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAchievements();
  }, []);

  const fetchAchievements = async () => {
    try {
      const { data } = await supabase.from('achievements').select('*').maybeSingle();

      if (data) {
        setAchievements(data);
      }
    } catch (error) {
      console.error('Error fetching achievements:', error);
    } finally {
      setLoading(false);
    }
  };

  const stats = achievements
    ? [
        {
          icon: MapPin,
          value: achievements.total_areas_cleaned,
          label: 'Areas Cleaned',
          color: 'from-green-500 to-green-600',
          bgColor: 'bg-green-50',
          iconColor: 'text-green-600',
        },
        {
          icon: Users,
          value: achievements.total_volunteers,
          label: 'Total Volunteers',
          color: 'from-blue-500 to-blue-600',
          bgColor: 'bg-blue-50',
          iconColor: 'text-blue-600',
        },
        {
          icon: Trash2,
          value: `${achievements.total_garbage_collected}kg`,
          label: 'Garbage Collected',
          color: 'from-red-500 to-red-600',
          bgColor: 'bg-red-50',
          iconColor: 'text-red-600',
        },
        {
          icon: MapPin,
          value: achievements.cities_reached,
          label: 'Cities Reached',
          color: 'from-purple-500 to-purple-600',
          bgColor: 'bg-purple-50',
          iconColor: 'text-purple-600',
        },
      ]
    : [];

  const milestones = [
    {
      year: '2023',
      title: 'Platform Launch',
      description: 'Started our journey to make cities cleaner',
      achievements: ['Built community of 100 volunteers', 'Cleaned 5 major areas', 'Collected 500kg waste'],
    },
    {
      year: '2024',
      title: 'Rapid Growth',
      description: 'Expanded to multiple cities and communities',
      achievements: ['Reached 500+ volunteers', 'Cleaned 25+ areas', 'Collected 2000kg+ waste'],
    },
    {
      year: '2025',
      title: 'Going Strong',
      description: 'Continuing our mission with more impact',
      achievements: ['Growing volunteer base', 'More cleanliness drives', 'Increased awareness'],
    },
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-green-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading achievements...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-blue-50">
      <section className="bg-gradient-to-r from-green-600 to-blue-600 text-white py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <Trophy className="w-20 h-20 mx-auto mb-6 text-yellow-300" />
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Our Achievements</h1>
          <p className="text-xl md:text-2xl text-green-100">
            Together, we're making a real difference in our communities
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all transform hover:-translate-y-2"
            >
              <div className={`bg-gradient-to-r ${stat.color} p-6`}>
                <stat.icon className="w-12 h-12 text-white mx-auto" />
              </div>
              <div className="p-6 text-center">
                <p className="text-4xl font-bold text-gray-800 mb-2">{stat.value}</p>
                <p className="text-gray-600 font-semibold">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <TrendingUp className="w-16 h-16 text-green-600 mx-auto mb-4" />
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Our Impact Over Time
            </h2>
            <p className="text-gray-600 text-lg">
              From humble beginnings to making real change
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-green-200"></div>
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div
                  key={index}
                  className={`flex items-center ${
                    index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                  } gap-8`}
                >
                  <div className="flex-1"></div>
                  <div className="relative z-10">
                    <div className="w-16 h-16 bg-gradient-to-r from-green-600 to-blue-600 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg">
                      {milestone.year}
                    </div>
                  </div>
                  <div className="flex-1">
                    <div
                      className={`bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition-shadow ${
                        index % 2 === 0 ? 'text-left' : 'text-right'
                      }`}
                    >
                      <h3 className="text-2xl font-bold text-gray-800 mb-2">
                        {milestone.title}
                      </h3>
                      <p className="text-gray-600 mb-4">{milestone.description}</p>
                      <ul className="space-y-2">
                        {milestone.achievements.map((achievement, idx) => (
                          <li key={idx} className="text-sm text-gray-600 flex items-center">
                            <span
                              className={`w-2 h-2 bg-green-500 rounded-full ${
                                index % 2 === 0 ? 'mr-2' : 'ml-2 order-2'
                              }`}
                            ></span>
                            <span className={index % 2 === 0 ? '' : 'order-1'}>
                              {achievement}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="bg-gradient-to-r from-green-600 to-blue-600 rounded-2xl shadow-2xl p-12 text-white text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Want to Add to These Numbers?
          </h2>
          <p className="text-xl mb-8 text-green-100">
            Every contribution counts. Join us today and be part of our success story!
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
            <a
              href="/donate"
              className="inline-flex items-center justify-center px-8 py-4 bg-blue-700 text-white rounded-lg font-semibold text-lg hover:bg-blue-800 transition-all shadow-lg"
            >
              Make a Donation
            </a>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">Recognition</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'Best Community Initiative 2024', org: 'City Council' },
              { title: 'Environmental Excellence Award', org: 'Green Earth Foundation' },
              { title: 'Top Civic Platform', org: 'Tech for Good' },
            ].map((award, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-green-50 to-blue-50 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow"
              >
                <Trophy className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
                <h3 className="font-bold text-gray-800 mb-2">{award.title}</h3>
                <p className="text-sm text-gray-600">{award.org}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
