'use client';

import { useState } from 'react';

interface Car {
  id: number;
  name: string;
  brand: string;
  year: number;
  price: number;
  mileage: string;
  condition: string;
  transmission: string;
  fuelType: string;
  image: string;
}

const cars: Car[] = [
  {
    id: 1,
    name: 'Model S',
    brand: 'Tesla',
    year: 2023,
    price: 89990,
    mileage: '5,000 km',
    condition: 'Like New',
    transmission: 'Automatic',
    fuelType: 'Electric',
    image: '🚗'
  },
  {
    id: 2,
    name: 'Mustang GT',
    brand: 'Ford',
    year: 2022,
    price: 55000,
    mileage: '15,000 km',
    condition: 'Excellent',
    transmission: 'Manual',
    fuelType: 'Petrol',
    image: '🏎️'
  },
  {
    id: 3,
    name: 'Civic Type R',
    brand: 'Honda',
    year: 2023,
    price: 42000,
    mileage: '8,000 km',
    condition: 'Excellent',
    transmission: 'Manual',
    fuelType: 'Petrol',
    image: '🚙'
  },
  {
    id: 4,
    name: 'X5 M50i',
    brand: 'BMW',
    year: 2022,
    price: 75000,
    mileage: '20,000 km',
    condition: 'Very Good',
    transmission: 'Automatic',
    fuelType: 'Petrol',
    image: '🚐'
  },
  {
    id: 5,
    name: 'Range Rover Sport',
    brand: 'Land Rover',
    year: 2021,
    price: 85000,
    mileage: '30,000 km',
    condition: 'Good',
    transmission: 'Automatic',
    fuelType: 'Diesel',
    image: '🚜'
  },
  {
    id: 6,
    name: 'Camry Hybrid',
    brand: 'Toyota',
    year: 2023,
    price: 35000,
    mileage: '10,000 km',
    condition: 'Excellent',
    transmission: 'Automatic',
    fuelType: 'Hybrid',
    image: '🚕'
  },
  {
    id: 7,
    name: 'C-Class AMG',
    brand: 'Mercedes',
    year: 2022,
    price: 68000,
    mileage: '18,000 km',
    condition: 'Very Good',
    transmission: 'Automatic',
    fuelType: 'Petrol',
    image: '🚗'
  },
  {
    id: 8,
    name: 'Cayenne S',
    brand: 'Porsche',
    year: 2023,
    price: 95000,
    mileage: '7,000 km',
    condition: 'Like New',
    transmission: 'Automatic',
    fuelType: 'Petrol',
    image: '🏁'
  },
  {
    id: 9,
    name: 'Model 3',
    brand: 'Tesla',
    year: 2022,
    price: 52000,
    mileage: '22,000 km',
    condition: 'Very Good',
    transmission: 'Automatic',
    fuelType: 'Electric',
    image: '⚡'
  }
];

export default function Home() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('All');
  const [maxPrice, setMaxPrice] = useState(100000);
  const [selectedCar, setSelectedCar] = useState<Car | null>(null);

  const brands = ['All', ...Array.from(new Set(cars.map(car => car.brand)))];

  const filteredCars = cars.filter(car => {
    const matchesSearch = car.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         car.brand.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesBrand = selectedBrand === 'All' || car.brand === selectedBrand;
    const matchesPrice = car.price <= maxPrice;
    return matchesSearch && matchesBrand && matchesPrice;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900">
      {/* Header */}
      <header className="bg-black/50 backdrop-blur-md shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold text-white flex items-center gap-2">
              🚗 <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Premium Auto Sales</span>
            </h1>
            <nav className="hidden md:flex gap-6 text-white">
              <a href="#inventory" className="hover:text-blue-400 transition">Inventory</a>
              <a href="#finance" className="hover:text-blue-400 transition">Financing</a>
              <a href="#about" className="hover:text-blue-400 transition">About Us</a>
              <a href="#contact" className="hover:text-blue-400 transition">Contact</a>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 px-4">
        <div className="container mx-auto text-center">
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Find Your Dream Car Today
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Premium selection of quality vehicles with competitive pricing and exceptional service
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-white">
            <div className="bg-white/10 backdrop-blur-md rounded-lg p-4 min-w-[150px]">
              <div className="text-3xl font-bold text-blue-400">{cars.length}+</div>
              <div className="text-sm text-gray-300">Vehicles</div>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-lg p-4 min-w-[150px]">
              <div className="text-3xl font-bold text-green-400">100%</div>
              <div className="text-sm text-gray-300">Satisfaction</div>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-lg p-4 min-w-[150px]">
              <div className="text-3xl font-bold text-purple-400">24/7</div>
              <div className="text-sm text-gray-300">Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section id="inventory" className="container mx-auto px-4 pb-8">
        <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 shadow-2xl">
          <h3 className="text-2xl font-bold text-white mb-4">Find Your Perfect Match</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-white mb-2 font-medium">Search</label>
              <input
                type="text"
                placeholder="Search by name or brand..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-3 rounded-lg bg-white/20 text-white placeholder-gray-400 border border-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-white mb-2 font-medium">Brand</label>
              <select
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="w-full px-4 py-3 rounded-lg bg-white/20 text-white border border-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {brands.map(brand => (
                  <option key={brand} value={brand} className="bg-gray-800">{brand}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-white mb-2 font-medium">
                Max Price: ${maxPrice.toLocaleString()}
              </label>
              <input
                type="range"
                min="20000"
                max="100000"
                step="5000"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full h-3 rounded-lg appearance-none cursor-pointer bg-white/20"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Car Listings */}
      <section className="container mx-auto px-4 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCars.map(car => (
            <div
              key={car.id}
              className="bg-white/10 backdrop-blur-md rounded-xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 cursor-pointer"
              onClick={() => setSelectedCar(car)}
            >
              <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-8 text-center">
                <div className="text-7xl mb-2">{car.image}</div>
                <div className="text-white font-bold text-xl">{car.year}</div>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="text-xl font-bold text-white">{car.brand} {car.name}</h3>
                    <p className="text-gray-400 text-sm">{car.year}</p>
                  </div>
                  <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                    {car.condition}
                  </span>
                </div>
                <div className="text-3xl font-bold text-blue-400 mb-4">
                  ${car.price.toLocaleString()}
                </div>
                <div className="grid grid-cols-2 gap-3 text-sm text-gray-300">
                  <div className="flex items-center gap-2">
                    <span>📊</span> {car.mileage}
                  </div>
                  <div className="flex items-center gap-2">
                    <span>⚙️</span> {car.transmission}
                  </div>
                  <div className="flex items-center gap-2">
                    <span>⛽</span> {car.fuelType}
                  </div>
                </div>
                <button className="w-full mt-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 rounded-lg font-bold hover:from-blue-600 hover:to-purple-700 transition">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
        {filteredCars.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🔍</div>
            <p className="text-xl text-gray-400">No cars match your criteria. Try adjusting your filters.</p>
          </div>
        )}
      </section>

      {/* Modal */}
      {selectedCar && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={() => setSelectedCar(null)}>
          <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl max-w-2xl w-full shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-12 text-center rounded-t-2xl">
              <div className="text-9xl mb-4">{selectedCar.image}</div>
              <h2 className="text-4xl font-bold text-white">{selectedCar.brand} {selectedCar.name}</h2>
              <p className="text-blue-100 text-xl mt-2">{selectedCar.year}</p>
            </div>
            <div className="p-8">
              <div className="text-4xl font-bold text-blue-400 mb-6">
                ${selectedCar.price.toLocaleString()}
              </div>
              <div className="grid grid-cols-2 gap-4 mb-6 text-white">
                <div className="bg-white/10 p-4 rounded-lg">
                  <div className="text-gray-400 text-sm">Mileage</div>
                  <div className="text-xl font-bold">{selectedCar.mileage}</div>
                </div>
                <div className="bg-white/10 p-4 rounded-lg">
                  <div className="text-gray-400 text-sm">Condition</div>
                  <div className="text-xl font-bold">{selectedCar.condition}</div>
                </div>
                <div className="bg-white/10 p-4 rounded-lg">
                  <div className="text-gray-400 text-sm">Transmission</div>
                  <div className="text-xl font-bold">{selectedCar.transmission}</div>
                </div>
                <div className="bg-white/10 p-4 rounded-lg">
                  <div className="text-gray-400 text-sm">Fuel Type</div>
                  <div className="text-xl font-bold">{selectedCar.fuelType}</div>
                </div>
              </div>
              <div className="flex gap-4">
                <button className="flex-1 bg-gradient-to-r from-green-500 to-green-600 text-white py-4 rounded-lg font-bold hover:from-green-600 hover:to-green-700 transition">
                  💰 Finance Options
                </button>
                <button className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 text-white py-4 rounded-lg font-bold hover:from-blue-600 hover:to-purple-700 transition">
                  📞 Contact Dealer
                </button>
              </div>
              <button
                onClick={() => setSelectedCar(null)}
                className="w-full mt-4 bg-gray-700 text-white py-3 rounded-lg font-bold hover:bg-gray-600 transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-black/50 backdrop-blur-md text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h4 className="text-xl font-bold mb-4">Premium Auto Sales</h4>
              <p className="text-gray-400">Your trusted partner for quality vehicles and exceptional service.</p>
            </div>
            <div>
              <h4 className="text-xl font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#inventory" className="hover:text-blue-400 transition">Browse Inventory</a></li>
                <li><a href="#finance" className="hover:text-blue-400 transition">Financing Options</a></li>
                <li><a href="#about" className="hover:text-blue-400 transition">About Us</a></li>
                <li><a href="#contact" className="hover:text-blue-400 transition">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-xl font-bold mb-4">Contact Info</h4>
              <ul className="space-y-2 text-gray-400">
                <li>📞 1-800-CAR-SALE</li>
                <li>📧 info@premiumauto.com</li>
                <li>📍 123 Auto Drive, Car City</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Premium Auto Sales. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
