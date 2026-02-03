'use client'

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Header/Navigation */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2">
              <div className="text-2xl">🐾</div>
              <h1 className="text-xl font-bold text-puppy-blue">Puppy Hotel</h1>
            </div>
            <nav className="hidden md:flex space-x-6">
              <a href="#services" className="text-gray-600 hover:text-puppy-blue transition-colors">Services</a>
              <a href="#amenities" className="text-gray-600 hover:text-puppy-blue transition-colors">Amenities</a>
              <a href="#contact" className="text-gray-600 hover:text-puppy-blue transition-colors">Contact</a>
            </nav>
            <button className="bg-puppy-orange text-white px-4 py-2 rounded-lg hover:bg-opacity-90 transition-colors">
              Book Now
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-puppy-blue to-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
          <div className="text-center">
            <div className="text-6xl md:text-8xl mb-4">🏨🐕</div>
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              Premium Pet Paradise
            </h2>
            <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto opacity-90">
              Give your furry friend the vacation they deserve! Professional care, luxury amenities, and endless love while you're away.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-puppy-orange text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-opacity-90 transition-colors">
                Book Your Stay
              </button>
              <button className="border-2 border-white text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-white hover:text-puppy-blue transition-colors">
                Take a Tour
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 bg-warm-gray">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Our Services
            </h3>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Everything your pup needs for a perfect stay
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">🛏️</div>
              <h4 className="text-xl font-semibold mb-2 text-gray-800">Luxury Suites</h4>
              <p className="text-gray-600">Comfortable, spacious rooms with orthopedic beds and climate control.</p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">🎾</div>
              <h4 className="text-xl font-semibold mb-2 text-gray-800">Play Time</h4>
              <p className="text-gray-600">Supervised play sessions with other friendly dogs in secure areas.</p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">🍖</div>
              <h4 className="text-xl font-semibold mb-2 text-gray-800">Gourmet Meals</h4>
              <p className="text-gray-600">Premium nutrition with custom dietary accommodations.</p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">🛁</div>
              <h4 className="text-xl font-semibold mb-2 text-gray-800">Spa Services</h4>
              <p className="text-gray-600">Grooming, baths, nail trims, and relaxation treatments.</p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">👨‍⚕️</div>
              <h4 className="text-xl font-semibold mb-2 text-gray-800">Health Monitoring</h4>
              <p className="text-gray-600">24/7 care with certified veterinary technicians on staff.</p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">📱</div>
              <h4 className="text-xl font-semibold mb-2 text-gray-800">Daily Updates</h4>
              <p className="text-gray-600">Photos and videos of your pup sent directly to your phone.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Amenities Section */}
      <section id="amenities" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Hotel Amenities
            </h3>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              State-of-the-art facilities designed for your dog's comfort and happiness
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-puppy-blue rounded-full flex items-center justify-center text-white text-xl">
                  🏊‍♀️
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-800">Swimming Pool</h4>
                  <p className="text-gray-600">Heated indoor pool for exercise and hydrotherapy.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-puppy-orange rounded-full flex items-center justify-center text-white text-xl">
                  🌳
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-800">Outdoor Gardens</h4>
                  <p className="text-gray-600">Secure outdoor spaces with agility equipment and nature trails.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-puppy-blue rounded-full flex items-center justify-center text-white text-xl">
                  📺
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-800">Dog TV Lounge</h4>
                  <p className="text-gray-600">Relaxation area with programming designed for dogs.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-puppy-orange rounded-full flex items-center justify-center text-white text-xl">
                  ❄️
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-800">Climate Control</h4>
                  <p className="text-gray-600">Perfect temperature and air quality maintained 24/7.</p>
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-puppy-yellow to-yellow-300 p-8 rounded-2xl">
              <div className="text-center">
                <div className="text-8xl mb-4">🏆</div>
                <h4 className="text-2xl font-bold text-gray-800 mb-4">Award Winning Care</h4>
                <p className="text-gray-700 mb-6">
                  Recognized as the #1 Pet Boarding Facility in the region for three consecutive years.
                </p>
                <div className="flex justify-center space-x-4 text-sm">
                  <div className="bg-white px-3 py-1 rounded-full">⭐ 5 Star Rating</div>
                  <div className="bg-white px-3 py-1 rounded-full">🏅 Best in Show</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-16 bg-warm-gray">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Pricing Plans
            </h3>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Flexible options for every budget and every pup
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-md">
              <h4 className="text-xl font-semibold text-gray-800 mb-4">Standard Stay</h4>
              <div className="text-3xl font-bold text-puppy-blue mb-4">$45<span className="text-lg text-gray-500">/night</span></div>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Comfortable suite</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> 3 meals daily</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Supervised playtime</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Daily photos</li>
              </ul>
              <button className="w-full bg-gray-200 text-gray-800 py-2 rounded-lg hover:bg-gray-300 transition-colors">
                Choose Plan
              </button>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-lg border-2 border-puppy-orange relative">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-puppy-orange text-white px-4 py-1 rounded-full text-sm">
                Most Popular
              </div>
              <h4 className="text-xl font-semibold text-gray-800 mb-4">Luxury Stay</h4>
              <div className="text-3xl font-bold text-puppy-blue mb-4">$75<span className="text-lg text-gray-500">/night</span></div>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Premium suite</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Gourmet meals</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Extended playtime</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Spa services</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Video calls</li>
              </ul>
              <button className="w-full bg-puppy-orange text-white py-2 rounded-lg hover:bg-opacity-90 transition-colors">
                Choose Plan
              </button>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-md">
              <h4 className="text-xl font-semibold text-gray-800 mb-4">VIP Experience</h4>
              <div className="text-3xl font-bold text-puppy-blue mb-4">$110<span className="text-lg text-gray-500">/night</span></div>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Presidential suite</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Personal trainer</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Daily grooming</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Swimming sessions</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> 24/7 live stream</li>
              </ul>
              <button className="w-full bg-gray-200 text-gray-800 py-2 rounded-lg hover:bg-gray-300 transition-colors">
                Choose Plan
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 bg-puppy-blue text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Book?
            </h3>
            <p className="text-lg opacity-90 max-w-2xl mx-auto">
              Contact us today to schedule a tour or make a reservation for your furry family member.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl mb-4">📞</div>
              <h4 className="text-xl font-semibold mb-2">Call Us</h4>
              <p className="opacity-90">(555) PUPPY-01</p>
            </div>
            
            <div>
              <div className="text-4xl mb-4">✉️</div>
              <h4 className="text-xl font-semibold mb-2">Email Us</h4>
              <p className="opacity-90">woof@puppyhotel.com</p>
            </div>
            
            <div>
              <div className="text-4xl mb-4">📍</div>
              <h4 className="text-xl font-semibold mb-2">Visit Us</h4>
              <p className="opacity-90">123 Dog Park Lane<br />Puppy Town, PT 12345</p>
            </div>
          </div>
          
          <div className="text-center mt-12">
            <button className="bg-puppy-orange text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-opacity-90 transition-colors">
              Schedule a Tour
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <div className="text-2xl">🐾</div>
              <h1 className="text-xl font-bold">Puppy Hotel</h1>
            </div>
            <div className="flex space-x-6">
              <a href="#" className="hover:text-puppy-orange transition-colors">Privacy</a>
              <a href="#" className="hover:text-puppy-orange transition-colors">Terms</a>
              <a href="#" className="hover:text-puppy-orange transition-colors">Reviews</a>
            </div>
          </div>
          <div className="text-center mt-4 pt-4 border-t border-gray-700">
            <p className="opacity-75">© 2024 Puppy Hotel. All rights reserved. Made with ❤️ for your furry friends.</p>
          </div>
        </div>
      </footer>
    </main>
  )
}