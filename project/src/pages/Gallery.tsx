import { useEffect, useState } from 'react';
import { Camera, MapPin } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { GalleryItem } from '../types';

export function Gallery() {
  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  useEffect(() => {
    fetchGalleryItems();
  }, []);

  const fetchGalleryItems = async () => {
    try {
      const { data } = await supabase
        .from('gallery_items')
        .select('*')
        .order('created_at', { ascending: false });

      setGalleryItems(data || []);
    } catch (error) {
      console.error('Error fetching gallery items:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-green-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading gallery...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-blue-50">
      <section className="bg-gradient-to-r from-green-600 to-blue-600 text-white py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <Camera className="w-20 h-20 mx-auto mb-6 text-green-200" />
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Transformation Gallery</h1>
          <p className="text-xl md:text-2xl text-green-100">
            See the amazing before and after results of our community efforts
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-16">
        {galleryItems.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {galleryItems.map((item) => (
              <div
                key={item.id}
                onClick={() => setSelectedItem(item)}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all transform hover:-translate-y-2 cursor-pointer"
              >
                <div className="relative">
                  <div className="grid grid-cols-2 gap-2 p-4">
                    <div className="relative">
                      <div className="absolute top-2 left-2 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold z-10">
                        Before
                      </div>
                      <img
                        src={item.before_photo_url}
                        alt="Before"
                        className="w-full h-48 object-cover rounded-lg"
                      />
                    </div>
                    <div className="relative">
                      <div className="absolute top-2 left-2 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold z-10">
                        After
                      </div>
                      <img
                        src={item.after_photo_url}
                        alt="After"
                        className="w-full h-48 object-cover rounded-lg"
                      />
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{item.title}</h3>
                  <p className="text-gray-600 flex items-center text-sm">
                    <MapPin className="w-4 h-4 mr-1 text-green-600" />
                    {item.location}
                  </p>
                  <p className="text-xs text-gray-500 mt-2">
                    {new Date(item.created_at).toLocaleDateString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center text-gray-500 py-12">
            <Camera className="w-16 h-16 mx-auto mb-4 text-gray-400" />
            <p>No gallery items yet. Check back soon to see our transformations!</p>
          </div>
        )}
      </section>

      {selectedItem && (
        <div
          className="fixed inset-0 bg-black bg-opacity-75 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-6xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-8">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-3xl font-bold text-gray-800 mb-2">
                    {selectedItem.title}
                  </h2>
                  <p className="text-gray-600 flex items-center">
                    <MapPin className="w-5 h-5 mr-2 text-green-600" />
                    {selectedItem.location}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedItem(null)}
                  className="text-gray-500 hover:text-gray-700 text-3xl leading-none"
                >
                  ×
                </button>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <h3 className="text-xl font-bold text-red-600">Before Cleaning</h3>
                  </div>
                  <img
                    src={selectedItem.before_photo_url}
                    alt="Before"
                    className="w-full h-96 object-cover rounded-lg shadow-lg"
                  />
                </div>
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <h3 className="text-xl font-bold text-green-600">After Cleaning</h3>
                  </div>
                  <img
                    src={selectedItem.after_photo_url}
                    alt="After"
                    className="w-full h-96 object-cover rounded-lg shadow-lg"
                  />
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-200">
                <p className="text-sm text-gray-500">
                  Transformation completed on {new Date(selectedItem.created_at).toLocaleDateString()}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      <section className="bg-gradient-to-r from-green-600 to-blue-600 text-white py-16 px-4 mt-16">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Be Part of the Next Transformation
          </h2>
          <p className="text-xl mb-8 text-green-100">
            Join our cleanliness drives and help create more before-and-after success stories!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/community"
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-green-600 rounded-lg font-semibold text-lg hover:bg-green-50 transition-all shadow-lg"
            >
              Join Next Drive
            </a>
            <a
              href="/report"
              className="inline-flex items-center justify-center px-8 py-4 bg-green-700 text-white rounded-lg font-semibold text-lg hover:bg-green-800 transition-all shadow-lg"
            >
              Report a Problem
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
