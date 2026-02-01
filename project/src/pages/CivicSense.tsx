import { Trash2, Recycle, Users, Heart, Check } from 'lucide-react';

export function CivicSense() {
  const quotes = [
    {
      text: 'Cleanliness is next to godliness',
      author: 'Ancient Proverb',
    },
    {
      text: 'The cleanliness of a city reflects the character of its citizens',
      author: 'Mahatma Gandhi',
    },
    {
      text: 'We do not inherit the earth from our ancestors; we borrow it from our children',
      author: 'Native American Proverb',
    },
  ];

  const goodHabits = [
    {
      icon: Trash2,
      title: 'Do Not Throw Garbage on Roads',
      description:
        'Always dispose of waste in designated bins. Keep a small bag in your vehicle for trash.',
      image: 'https://images.pexels.com/photos/802221/pexels-photo-802221.jpeg',
    },
    {
      icon: Recycle,
      title: 'Use Dustbins',
      description:
        'Separate dry and wet waste. Recycling helps reduce pollution and conserve resources.',
      image: 'https://images.pexels.com/photos/3952048/pexels-photo-3952048.jpeg',
    },
    {
      icon: Users,
      title: 'Keep Public Places Clean',
      description:
        'Treat public spaces as your own. Clean up after yourself in parks, beaches, and streets.',
      image: 'https://images.pexels.com/photos/2132180/pexels-photo-2132180.jpeg',
    },
    {
      icon: Heart,
      title: 'Respect Public Property',
      description:
        'Do not vandalize or damage public infrastructure. Report damaged property to authorities.',
      image: 'https://images.pexels.com/photos/1105766/pexels-photo-1105766.jpeg',
    },
  ];

  const beforeAfterExamples = [
    {
      before: 'https://images.pexels.com/photos/2768961/pexels-photo-2768961.jpeg',
      after: 'https://images.pexels.com/photos/1105766/pexels-photo-1105766.jpeg',
      label: 'Street Transformation',
    },
    {
      before: 'https://images.pexels.com/photos/3181031/pexels-photo-3181031.jpeg',
      after: 'https://images.pexels.com/photos/2132180/pexels-photo-2132180.jpeg',
      label: 'Park Cleanup',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-blue-50">
      <section className="bg-gradient-to-r from-green-600 to-blue-600 text-white py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Clean City Starts With You
          </h1>
          <p className="text-xl md:text-2xl text-green-100">
            Small actions create big changes. Be the change you want to see.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-12">
          Inspirational Quotes
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {quotes.map((quote, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition-shadow"
            >
              <div className="text-5xl text-green-600 mb-4">"</div>
              <p className="text-lg text-gray-700 italic mb-4 leading-relaxed">
                {quote.text}
              </p>
              <p className="text-sm text-gray-500 font-semibold">- {quote.author}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-4">
            Good Civic Habits
          </h2>
          <p className="text-center text-gray-600 mb-12 text-lg">
            Practice these habits daily to make a real difference
          </p>
          <div className="grid md:grid-cols-2 gap-8">
            {goodHabits.map((habit, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-green-50 to-blue-50 rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all transform hover:-translate-y-2"
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={habit.image}
                    alt={habit.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="bg-green-600 rounded-full p-3 flex-shrink-0">
                      <habit.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-800 mb-2">
                        {habit.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">{habit.description}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-4">
          Transformation Through Action
        </h2>
        <p className="text-center text-gray-600 mb-12 text-lg">
          See how civic responsibility transforms our streets
        </p>
        <div className="grid md:grid-cols-2 gap-8">
          {beforeAfterExamples.map((example, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow"
            >
              <div className="grid grid-cols-2 gap-4 p-6">
                <div>
                  <p className="text-sm font-bold text-red-600 mb-3 text-center uppercase tracking-wide">
                    Before
                  </p>
                  <img
                    src={example.before}
                    alt="Before"
                    className="w-full h-56 object-cover rounded-lg"
                  />
                </div>
                <div>
                  <p className="text-sm font-bold text-green-600 mb-3 text-center uppercase tracking-wide">
                    After
                  </p>
                  <img
                    src={example.after}
                    alt="After"
                    className="w-full h-56 object-cover rounded-lg"
                  />
                </div>
              </div>
              <div className="px-6 pb-6">
                <p className="text-center text-lg font-semibold text-gray-800">
                  {example.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-gradient-to-r from-green-600 to-blue-600 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">
            Civic Sense Pledge
          </h2>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8">
            <div className="space-y-4">
              {[
                'I will not litter on streets or public places',
                'I will use dustbins and encourage others to do the same',
                'I will report civic issues to help maintain my city',
                'I will participate in community cleanliness drives',
                'I will respect and protect public property',
                'I will educate others about the importance of cleanliness',
              ].map((pledge, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <Check className="w-6 h-6 text-green-300 flex-shrink-0 mt-1" />
                  <p className="text-lg text-white leading-relaxed">{pledge}</p>
                </div>
              ))}
            </div>
          </div>
          <p className="text-center text-xl mt-8 text-green-100 font-semibold">
            Together, we can create a cleaner, healthier city for everyone!
          </p>
        </div>
      </section>
    </div>
  );
}
