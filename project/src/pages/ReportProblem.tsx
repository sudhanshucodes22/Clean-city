import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, MapPin, AlertCircle, CheckCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';

export function ReportProblem() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    problemType: 'Garbage',
    location: '',
    description: '',
    photoUrl: '',
  });

  const problemTypes = ['Garbage', 'Pothole', 'Street Light', 'Other'];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session) {
        setError('Please sign in to report a problem');
        navigate('/auth');
        return;
      }

      const { error: insertError } = await supabase.from('problems').insert([
        {
          user_id: session.user.id,
          problem_type: formData.problemType,
          location: formData.location,
          description: formData.description,
          photo_url: formData.photoUrl || null,
          status: 'Pending',
        },
      ]);

      if (insertError) throw insertError;

      const { data: profile } = await supabase
        .from('profiles')
        .select('contribution_points')
        .eq('id', session.user.id)
        .maybeSingle();

      if (profile) {
        const newPoints = (profile.contribution_points || 0) + 10;
        let newLevel = 'Bronze Cleaner';
        if (newPoints >= 100) newLevel = 'Gold Cleaner';
        else if (newPoints >= 50) newLevel = 'Silver Cleaner';

        await supabase
          .from('profiles')
          .update({
            contribution_points: newPoints,
            reward_level: newLevel,
          })
          .eq('id', session.user.id);
      }

      setSuccess(true);
      setFormData({
        problemType: 'Garbage',
        location: '',
        description: '',
        photoUrl: '',
      });
    } catch (err: any) {
      setError(err.message || 'Failed to submit report');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-green-50 to-blue-50 py-16 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
            <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Thank You for Helping Improve Your City!
            </h2>
            <p className="text-gray-600 text-lg mb-4">
              Your report has been submitted successfully. Our team will review it shortly.
            </p>
            <p className="text-green-600 font-semibold mb-8">
              You earned 10 contribution points!
            </p>
            <div className="flex gap-4 justify-center">
              <button
                onClick={() => setSuccess(false)}
                className="px-6 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-colors"
              >
                Report Another Problem
              </button>
              <button
                onClick={() => navigate('/')}
                className="px-6 py-3 bg-gray-200 text-gray-800 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
              >
                Back to Home
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-blue-50 py-16 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Report a Problem</h1>
          <p className="text-gray-600 text-lg">
            Help us identify and fix issues in your community
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-600">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Problem Type
              </label>
              <select
                value={formData.problemType}
                onChange={(e) =>
                  setFormData({ ...formData, problemType: e.target.value })
                }
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                required
              >
                {problemTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                <MapPin className="w-4 h-4 inline mr-1" />
                Location
              </label>
              <input
                type="text"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                placeholder="Enter the exact location (e.g., Main Street near City Hall)"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Description
              </label>
              <textarea
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                placeholder="Describe the problem in detail..."
                rows={5}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                <Upload className="w-4 h-4 inline mr-1" />
                Photo URL (Optional)
              </label>
              <input
                type="url"
                value={formData.photoUrl}
                onChange={(e) => setFormData({ ...formData, photoUrl: e.target.value })}
                placeholder="Enter image URL or leave blank"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
              <p className="text-sm text-gray-500 mt-2">
                You can upload your image to a service like Imgur and paste the link here
              </p>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-lg font-semibold text-lg hover:from-green-700 hover:to-blue-700 transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Submitting...' : 'Submit Report'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
