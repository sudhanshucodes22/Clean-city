import { useState } from 'react';
import { Heart, DollarSign, CheckCircle, ShoppingBag } from 'lucide-react';
import { supabase } from '../lib/supabase';

export function Donate() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState({
    amount: '',
    donorName: '',
    donorEmail: '',
    message: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      const { error } = await supabase.from('donations').insert([
        {
          user_id: session?.user?.id || null,
          amount: parseFloat(formData.amount),
          donor_name: formData.donorName,
          donor_email: formData.donorEmail,
          message: formData.message || null,
        },
      ]);

      if (error) throw error;

      setSuccess(true);
      setFormData({
        amount: '',
        donorName: '',
        donorEmail: '',
        message: '',
      });
    } catch (error) {
      console.error('Error submitting donation:', error);
      alert('Failed to process donation. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const fundUsage = [
    {
      icon: ShoppingBag,
      item: 'Brooms & Cleaning Tools',
      description: 'Professional-grade equipment for effective cleaning',
    },
    {
      icon: Heart,
      item: 'Protective Gear',
      description: 'Gloves, masks, and safety equipment for volunteers',
    },
    {
      icon: ShoppingBag,
      item: 'Garbage Bags',
      description: 'Eco-friendly, durable bags for waste collection',
    },
    {
      icon: Heart,
      item: 'Awareness Materials',
      description: 'Posters, banners, and educational content',
    },
  ];

  const suggestedAmounts = [10, 25, 50, 100, 250, 500];

  if (success) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-green-50 to-blue-50 py-16 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
            <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Thank You for Your Generous Donation!
            </h2>
            <p className="text-gray-600 text-lg mb-8">
              Your contribution will help us make our city cleaner and more beautiful.
              Together, we can create lasting change!
            </p>
            <button
              onClick={() => setSuccess(false)}
              className="px-8 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-colors"
            >
              Make Another Donation
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-blue-50">
      <section className="bg-gradient-to-r from-green-600 to-blue-600 text-white py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <Heart className="w-20 h-20 mx-auto mb-6 text-green-200" />
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Support Our Mission</h1>
          <p className="text-xl md:text-2xl text-green-100">
            Your donation helps us build a cleaner, healthier community
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-6">How We Use Your Funds</h2>
            <p className="text-gray-600 mb-8 text-lg leading-relaxed">
              All funds are used only for cleanliness drives and awareness campaigns.
              We maintain complete transparency in our operations.
            </p>

            <div className="space-y-6">
              {fundUsage.map((item, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-start space-x-4">
                    <div className="bg-green-100 rounded-full p-3 flex-shrink-0">
                      <item.icon className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-gray-800 mb-1">{item.item}</h3>
                      <p className="text-gray-600">{item.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 bg-green-50 border border-green-200 rounded-xl p-6">
              <p className="text-green-800 font-semibold text-center">
                ✓ 100% Transparent • ✓ Tax Deductible • ✓ Secure Payments
              </p>
            </div>
          </div>

          <div>
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Make a Donation</h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Select Amount
                  </label>
                  <div className="grid grid-cols-3 gap-3 mb-4">
                    {suggestedAmounts.map((amount) => (
                      <button
                        key={amount}
                        type="button"
                        onClick={() => setFormData({ ...formData, amount: amount.toString() })}
                        className={`py-3 px-4 rounded-lg font-semibold transition-all ${
                          formData.amount === amount.toString()
                            ? 'bg-green-600 text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        ${amount}
                      </button>
                    ))}
                  </div>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="number"
                      value={formData.amount}
                      onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                      placeholder="Or enter custom amount"
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      required
                      min="1"
                      step="0.01"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    value={formData.donorName}
                    onChange={(e) => setFormData({ ...formData, donorName: e.target.value })}
                    placeholder="Enter your full name"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={formData.donorEmail}
                    onChange={(e) => setFormData({ ...formData, donorEmail: e.target.value })}
                    placeholder="your.email@example.com"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Message (Optional)
                  </label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Leave a message of support..."
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-lg font-semibold text-lg hover:from-green-700 hover:to-blue-700 transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'Processing...' : `Donate $${formData.amount || '0'}`}
                </button>
              </form>

              <p className="text-xs text-gray-500 text-center mt-6">
                By donating, you agree that all funds will be used exclusively for community
                cleanliness initiatives and related awareness programs.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
