import { Leaf, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Leaf className="w-8 h-8 text-green-500" />
              <span className="text-xl font-bold">Clean City</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              This platform promotes civic sense, cleanliness, and responsible citizenship.
              Together we can make our city clean and beautiful.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/report" className="text-gray-400 hover:text-green-500 transition-colors">
                  Report a Problem
                </Link>
              </li>
              <li>
                <Link to="/community" className="text-gray-400 hover:text-green-500 transition-colors">
                  Join as Volunteer
                </Link>
              </li>
              <li>
                <Link to="/donate" className="text-gray-400 hover:text-green-500 transition-colors">
                  Make a Donation
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="text-gray-400 hover:text-green-500 transition-colors">
                  View Gallery
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-center space-x-2 text-gray-400">
                <Mail className="w-4 h-4 text-green-500" />
                <span>contact@cleancity.org</span>
              </li>
              <li className="flex items-center space-x-2 text-gray-400">
                <Phone className="w-4 h-4 text-green-500" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center space-x-2 text-gray-400">
                <MapPin className="w-4 h-4 text-green-500" />
                <span>Your City, State</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-800 text-center text-gray-400 text-sm">
          <p>&copy; {new Date().getFullYear()} Clean City Platform. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
