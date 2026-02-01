import { Link } from 'react-router-dom';
import { AlertCircle, Trash2, Lightbulb, Heart } from 'lucide-react';

export function Home() {
  const beforeAfterImages = [
    {
      before: 'https://images.pexels.com/photos/2768961/pexels-photo-2768961.jpeg',
      after: 'https://images.pexels.com/photos/1105766/pexels-photo-1105766.jpeg',
      label: 'Main Street Cleanup',
    },
    {
      before: 'https://images.pexels.com/photos/3181031/pexels-photo-3181031.jpeg',
      after: 'https://images.pexels.com/photos/2132180/pexels-photo-2132180.jpeg',
      label: 'Park Restoration',
    },
    {
      before: 'https://images.pexels.com/photos/4587955/pexels-photo-4587955.jpeg',
      after: 'https://images.pexels.com/photos/1647962/pexels-photo-1647962.jpeg',
      label: 'Road Improvement',
    },
  ];

  const problems = [
    {
      icon: Trash2,
      title: 'Garbage on Roads',
      description: 'Report illegal dumping and overflowing bins',
      image: 'https://images.pexels.com/photos/2768961/pexels-photo-2768961.jpeg',
    },
    {
      icon: AlertCircle,
      title: 'Potholes',
      description: 'Report dangerous road conditions',
      image: 'https://images.pexels.com/photos/4587955/pexels-photo-4587955.jpeg',
    },
    {
      icon: Lightbulb,
      title: 'Broken Street Lights',
      description: 'Help make streets safer at night',
      image: 'https://images.pexels.com/photos/1108572/pexels-photo-1108572.jpeg',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-blue-50">
      <section className="relative bg-gradient-to-r from-green-600 to-blue-600 text-white py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Together We Can Make Our City
            <br />
            Clean and Beautiful
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-green-100">
            Join the movement for a cleaner, greener tomorrow
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/report"
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-green-600 rounded-lg font-semibold text-lg hover:bg-green-50 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              <AlertCircle className="w-5 h-5 mr-2" />
              Report a Problem
            </Link>
            <Link
              to="/community"
              className="inline-flex items-center justify-center px-8 py-4 bg-green-700 text-white rounded-lg font-semibold text-lg hover:bg-green-800 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              <Heart className="w-5 h-5 mr-2" />
              Join Cleanliness Drive
            </Link>
            <Link
              to="/donate"
              className="inline-flex items-center justify-center px-8 py-4 bg-blue-700 text-white rounded-lg font-semibold text-lg hover:bg-blue-800 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              Donate
            </Link>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-12">
          Common Problems We Solve
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {problems.map((problem, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all transform hover:-translate-y-2"
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={problem.image}
                  alt={problem.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <problem.icon className="w-12 h-12 text-red-500 mb-4" />
                <h3 className="text-xl font-bold text-gray-800 mb-2">{problem.title}</h3>
                <p className="text-gray-600">{problem.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-4">
            Before & After: Our Impact
          </h2>
          <p className="text-center text-gray-600 mb-12 text-lg">
            See the transformation we've achieved together
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            {beforeAfterImages.map((item, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow"
              >
                <div className="grid grid-cols-2 gap-2 p-4">
                  <div>
                    <p className="text-sm font-semibold text-red-600 mb-2 text-center">
                      Before
                    </p>
                    <img
                      src={item.before}
                      alt="Before"
                      className="w-full h-48 object-cover rounded-lg"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-green-600 mb-2 text-center">
                      After
                    </p>
                    <img
                      src={item.after}
                      alt="After"
                      className="w-full h-48 object-cover rounded-lg"
                    />
                  </div>
                </div>
                <div className="px-4 pb-4">
                  <p className="text-center font-semibold text-gray-800">{item.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-r from-green-600 to-blue-600 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Make a Difference?
          </h2>
          <p className="text-xl mb-8 text-green-100">
            Every action counts. Start your journey towards a cleaner city today.
          </p>
          <Link
            to="/report"
            className="inline-flex items-center px-8 py-4 bg-white text-green-600 rounded-lg font-semibold text-lg hover:bg-green-50 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            Get Started Now
          </Link>
        </div>
      </section>
    </div>
  );
}
