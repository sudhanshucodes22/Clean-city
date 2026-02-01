import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, Calendar, Clock, MapPin, CheckCircle, Heart } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { CleanlinessDrive } from '../types';

export function Community() {
  const navigate = useNavigate();
  const [drives, setDrives] = useState<CleanlinessDrive[]>([]);
  const [loading, setLoading] = useState(true);
  const [joining, setJoining] = useState<string | null>(null);
  const [isVolunteer, setIsVolunteer] = useState(false);
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchDrives();
    checkVolunteerStatus();
  }, []);

  const fetchDrives = async () => {
    try {
      const { data } = await supabase
        .from('cleanliness_drives')
        .select('*')
        .order('date', { ascending: true });

      setDrives(data || []);
    } catch (error) {
      console.error('Error fetching drives:', error);
    } finally {
      setLoading(false);
    }
  };

  const checkVolunteerStatus = async () => {
    const {
      data: { session },
    } = await supabase.auth.getSession();
    if (session) {
      const { data } = await supabase
        .from('volunteers')
        .select('*')
        .eq('user_id', session.user.id)
        .maybeSingle();
      setIsVolunteer(!!data);
    }
  };

  const handleRegisterAsVolunteer = async () => {
    const {
      data: { session },
    } = await supabase.auth.getSession();

    if (!session) {
      navigate('/auth');
      return;
    }

    try {
      const { error } = await supabase.from('volunteers').insert([
        {
          user_id: session.user.id,
          activities_participated: 0,
          hours_contributed: 0,
        },
      ]);

      if (error) {
        if (error.code === '23505') {
          setSuccess('You are already registered as a volunteer!');
        } else {
          throw error;
        }
      } else {
        setIsVolunteer(true);
        setSuccess('Successfully registered as a volunteer!');
      }
    } catch (error) {
      console.error('Error registering as volunteer:', error);
      alert('Failed to register. Please try again.');
    }
  };

  const handleJoinDrive = async (driveId: string) => {
    const {
      data: { session },
    } = await supabase.auth.getSession();

    if (!session) {
      navigate('/auth');
      return;
    }

    if (!isVolunteer) {
      alert('Please register as a volunteer first!');
      return;
    }

    setJoining(driveId);

    try {
      const { error: participantError } = await supabase.from('drive_participants').insert([
        {
          drive_id: driveId,
          user_id: session.user.id,
        },
      ]);

      if (participantError) {
        if (participantError.code === '23505') {
          setSuccess('You have already joined this drive!');
        } else {
          throw participantError;
        }
      } else {
        const drive = drives.find((d) => d.id === driveId);
        if (drive) {
          await supabase
            .from('cleanliness_drives')
            .update({ participants: drive.participants + 1 })
            .eq('id', driveId);
        }

        setSuccess('Successfully joined the cleanliness drive!');
        fetchDrives();
      }
    } catch (error) {
      console.error('Error joining drive:', error);
      alert('Failed to join drive. Please try again.');
    } finally {
      setJoining(null);
    }
  };

  const upcomingDrives = drives.filter((d) => d.status === 'Upcoming');
  const completedDrives = drives.filter((d) => d.status === 'Completed');

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-green-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading community drives...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-blue-50">
      <section className="bg-gradient-to-r from-green-600 to-blue-600 text-white py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <Users className="w-20 h-20 mx-auto mb-6 text-green-200" />
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Join Our Community</h1>
          <p className="text-xl md:text-2xl text-green-100 mb-8">
            Be part of the change. Volunteer for cleanliness drives and make a real impact.
          </p>
          {!isVolunteer && (
            <button
              onClick={handleRegisterAsVolunteer}
              className="inline-flex items-center px-8 py-4 bg-white text-green-600 rounded-lg font-semibold text-lg hover:bg-green-50 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              <Heart className="w-5 h-5 mr-2" />
              Register as Volunteer
            </button>
          )}
          {isVolunteer && (
            <div className="inline-flex items-center px-8 py-4 bg-green-700 rounded-lg text-lg">
              <CheckCircle className="w-5 h-5 mr-2" />
              You are a registered volunteer
            </div>
          )}
        </div>
      </section>

      {success && (
        <div className="max-w-7xl mx-auto px-4 mt-8">
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-green-800 text-center">
            {success}
          </div>
        </div>
      )}

      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-12">
          Upcoming Cleanliness Drives
        </h2>

        {upcomingDrives.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {upcomingDrives.map((drive) => (
              <div
                key={drive.id}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all transform hover:-translate-y-2"
              >
                <div className="bg-gradient-to-r from-green-600 to-blue-600 p-6 text-white">
                  <h3 className="text-2xl font-bold mb-2">{drive.title}</h3>
                  <p className="text-green-100">{drive.status}</p>
                </div>
                <div className="p-6 space-y-4">
                  <div className="flex items-start space-x-3">
                    <Calendar className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold text-gray-800">Date</p>
                      <p className="text-gray-600">{new Date(drive.date).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Clock className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold text-gray-800">Time</p>
                      <p className="text-gray-600">{drive.time}</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <MapPin className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold text-gray-800">Location</p>
                      <p className="text-gray-600">{drive.location}</p>
                    </div>
                  </div>
                  {drive.description && (
                    <div className="pt-4 border-t border-gray-200">
                      <p className="text-gray-600 text-sm leading-relaxed">{drive.description}</p>
                    </div>
                  )}
                  <div className="pt-4 border-t border-gray-200 flex items-center justify-between">
                    <div className="flex items-center space-x-2 text-gray-600">
                      <Users className="w-5 h-5" />
                      <span className="font-semibold">{drive.participants} joined</span>
                    </div>
                    <button
                      onClick={() => handleJoinDrive(drive.id)}
                      disabled={!isVolunteer || joining === drive.id}
                      className="px-6 py-2 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {joining === drive.id ? 'Joining...' : 'Join Drive'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center text-gray-500 py-12">
            <Calendar className="w-16 h-16 mx-auto mb-4 text-gray-400" />
            <p>No upcoming drives at the moment. Check back soon!</p>
          </div>
        )}
      </section>

      {completedDrives.length > 0 && (
        <section className="bg-white py-16 px-4">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-12">
              Completed Drives
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {completedDrives.map((drive) => (
                <div
                  key={drive.id}
                  className="bg-gray-50 rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow"
                >
                  <div className="bg-gray-600 p-6 text-white">
                    <h3 className="text-xl font-bold mb-2">{drive.title}</h3>
                    <p className="text-gray-200 text-sm">{drive.status}</p>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
                      <span>{new Date(drive.date).toLocaleDateString()}</span>
                      <span className="flex items-center">
                        <Users className="w-4 h-4 mr-1" />
                        {drive.participants}
                      </span>
                    </div>
                    <p className="text-gray-600">
                      <MapPin className="w-4 h-4 inline mr-1" />
                      {drive.location}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
