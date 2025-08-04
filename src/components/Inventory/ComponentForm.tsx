import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { Component } from '../../types';

interface ComponentFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (component: Omit<Component, 'id' | 'createdAt'>) => void;
  editingComponent?: Component | null;
}

const categories = [
  'Resistors',
  'Capacitors',
  'Inductors',
  'Diodes',
  'Transistors',
  'Integrated Circuits (ICs)',
  'Connectors',
  'Sensors',
  'Microcontrollers/Development Boards',
  'Switches/Buttons',
  'LEDs/Displays',
  'Cables/Wires',
  'Mechanical Parts/Hardware',
  'Miscellaneous Lab Supplies',
];

const ComponentForm: React.FC<ComponentFormProps> = ({ isOpen, onClose, onSubmit, editingComponent }) => {
  const [formData, setFormData] = useState({
    name: '',
    manufacturer: '',
    partNumber: '',
    description: '',
    quantity: 0,
    location: '',
    unitPrice: 0,
    datasheetLink: '',
    category: '',
    criticalLowThreshold: 0,
    lastMovement: '',
  });

  useEffect(() => {
    if (editingComponent) {
      setFormData({
        name: editingComponent.name,
        manufacturer: editingComponent.manufacturer,
        partNumber: editingComponent.partNumber,
        description: editingComponent.description,
        quantity: editingComponent.quantity,
        location: editingComponent.location,
        unitPrice: editingComponent.unitPrice,
        datasheetLink: editingComponent.datasheetLink || '',
        category: editingComponent.category,
        criticalLowThreshold: editingComponent.criticalLowThreshold,
        lastMovement: editingComponent.lastMovement || '',
      });
    } else {
      setFormData({
        name: '',
        manufacturer: '',
        partNumber: '',
        description: '',
        quantity: 0,
        location: '',
        unitPrice: 0,
        datasheetLink: '',
        category: '',
        criticalLowThreshold: 0,
        lastMovement: '',
      });
    }
  }, [editingComponent, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    onClose();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name.includes('quantity') || name.includes('Price') || name.includes('Threshold') 
        ? parseFloat(value) || 0
        : value
    }));
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">
            {editingComponent ? 'Edit Component' : 'Add New Component'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200"
          >
            <X size={20} className="text-gray-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Component Name *
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Manufacturer/Supplier *
              </label>
              <input
                type="text"
                name="manufacturer"
                value={formData.manufacturer}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Part Number *
              </label>
              <input
                type="text"
                name="partNumber"
                value={formData.partNumber}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Category *
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              >
                <option value="">Select Category</option>
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Quantity *
              </label>
              <input
                type="number"
                name="quantity"
                value={formData.quantity}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                min="0"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Location/Bin *
              </label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Unit Price (₹) *
              </label>
              <input
                type="number"
                name="unitPrice"
                value={formData.unitPrice}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                step="0.01"
                min="0"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Critical Low Threshold *
              </label>
              <input
                type="number"
                name="criticalLowThreshold"
                value={formData.criticalLowThreshold}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                min="0"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={3}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Datasheet Link
            </label>
            <input
              type="url"
              name="datasheetLink"
              value={formData.datasheetLink}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="https://..."
            />
          </div>

          <div className="flex space-x-4 pt-6 border-t border-gray-200">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-200"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
            >
              {editingComponent ? 'Update Component' : 'Add Component'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ComponentForm;