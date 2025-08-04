import React, { useState, useMemo } from 'react';
import { Search, Filter, MapPin, Package, DollarSign } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import ComponentCard from '../Inventory/ComponentCard';

const SearchView: React.FC = () => {
  const { components, currentUser } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    category: '',
    location: '',
    quantityMin: '',
    quantityMax: '',
    priceMin: '',
    priceMax: '',
    lowStock: false,
    oldStock: false,
  });

  const categories = Array.from(new Set(components.map(c => c.category))).sort();
  const locations = Array.from(new Set(components.map(c => c.location))).sort();

  const filteredComponents = useMemo(() => {
    return components.filter(component => {
      // Text search
      const matchesSearch = !searchTerm || 
        component.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        component.partNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
        component.manufacturer.toLowerCase().includes(searchTerm.toLowerCase()) ||
        component.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        component.location.toLowerCase().includes(searchTerm.toLowerCase());

      // Category filter
      const matchesCategory = !filters.category || component.category === filters.category;

      // Location filter
      const matchesLocation = !filters.location || component.location === filters.location;

      // Quantity range filter
      const matchesQuantityMin = !filters.quantityMin || component.quantity >= parseInt(filters.quantityMin);
      const matchesQuantityMax = !filters.quantityMax || component.quantity <= parseInt(filters.quantityMax);

      // Price range filter
      const matchesPriceMin = !filters.priceMin || component.unitPrice >= parseFloat(filters.priceMin);
      const matchesPriceMax = !filters.priceMax || component.unitPrice <= parseFloat(filters.priceMax);

      // Low stock filter
      const matchesLowStock = !filters.lowStock || component.quantity <= component.criticalLowThreshold;

      // Old stock filter
      const matchesOldStock = !filters.oldStock || (() => {
        if (!component.lastMovement) return true;
        const lastMovement = new Date(component.lastMovement);
        const threeMonthsAgo = new Date();
        threeMonthsAgo.setMonth(threeMonthsAgo.getMonth() - 3);
        return lastMovement < threeMonthsAgo;
      })();

      return matchesSearch && matchesCategory && matchesLocation && 
             matchesQuantityMin && matchesQuantityMax && 
             matchesPriceMin && matchesPriceMax && 
             matchesLowStock && matchesOldStock;
    });
  }, [components, searchTerm, filters]);

  const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type, checked } = e.target as HTMLInputElement;
    setFilters(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const clearFilters = () => {
    setSearchTerm('');
    setFilters({
      category: '',
      location: '',
      quantityMin: '',
      quantityMax: '',
      priceMin: '',
      priceMax: '',
      lowStock: false,
      oldStock: false,
    });
  };

  const activeFiltersCount = Object.values(filters).filter(value => 
    typeof value === 'boolean' ? value : value !== ''
  ).length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Advanced Search</h1>
        <p className="text-gray-600 mt-1">Search and filter inventory components</p>
      </div>

      {/* Search Bar */}
      <div className="bg-white rounded-xl p-6 border border-gray-200">
        <div className="relative">
          <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search by name, part number, manufacturer, description, or location..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
          />
        </div>
      </div>

      {/* Advanced Filters */}
      <div className="bg-white rounded-xl border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <Filter size={20} className="text-gray-600 mr-2" />
              <h3 className="text-lg font-semibold text-gray-900">Advanced Filters</h3>
              {activeFiltersCount > 0 && (
                <span className="ml-2 px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                  {activeFiltersCount} active
                </span>
              )}
            </div>
            {activeFiltersCount > 0 && (
              <button
                onClick={clearFilters}
                className="text-blue-600 hover:text-blue-800 text-sm font-medium"
              >
                Clear All
              </button>
            )}
          </div>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Category Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
              <select
                name="category"
                value={filters.category}
                onChange={handleFilterChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">All Categories</option>
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>

            {/* Location Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
              <select
                name="location"
                value={filters.location}
                onChange={handleFilterChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">All Locations</option>
                {locations.map(location => (
                  <option key={location} value={location}>{location}</option>
                ))}
              </select>
            </div>

            {/* Quantity Range */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Quantity Range</label>
              <div className="flex space-x-2">
                <input
                  type="number"
                  name="quantityMin"
                  value={filters.quantityMin}
                  onChange={handleFilterChange}
                  placeholder="Min"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <input
                  type="number"
                  name="quantityMax"
                  value={filters.quantityMax}
                  onChange={handleFilterChange}
                  placeholder="Max"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Price Range */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Price Range (₹)</label>
              <div className="flex space-x-2">
                <input
                  type="number"
                  name="priceMin"
                  value={filters.priceMin}
                  onChange={handleFilterChange}
                  placeholder="Min"
                  step="0.01"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <input
                  type="number"
                  name="priceMax"
                  value={filters.priceMax}
                  onChange={handleFilterChange}
                  placeholder="Max"
                  step="0.01"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Special Filters */}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">Special Filters</label>
              <div className="space-y-2">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    name="lowStock"
                    checked={filters.lowStock}
                    onChange={handleFilterChange}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="ml-2 text-sm text-gray-700">Low Stock Items Only</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    name="oldStock"
                    checked={filters.oldStock}
                    onChange={handleFilterChange}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="ml-2 text-sm text-gray-700">Old Stock Items Only (3+ months)</span>
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="bg-white rounded-xl p-6 border border-gray-200">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Search Results</h3>
          <span className="text-sm text-gray-600">{filteredComponents.length} components found</span>
        </div>

        {filteredComponents.length === 0 ? (
          <div className="text-center py-12">
            <Search className="mx-auto text-gray-400 mb-4" size={48} />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No Results Found</h3>
            <p className="text-gray-600">Try adjusting your search terms or filters</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredComponents.map((component) => (
              <ComponentCard
                key={component.id}
                component={component}
                onEdit={() => {}}
                onDelete={() => {}}
                canEdit={false}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchView;