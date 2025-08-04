import React, { useState } from 'react';
import { X, Plus, Minus } from 'lucide-react';
import { useApp } from '../../context/AppContext';
//import { InventoryMovement } from '../../types';

interface MovementFormProps {
  type: 'inward' | 'outward';
  isOpen: boolean;
  onClose: () => void;
}

const MovementForm: React.FC<MovementFormProps> = ({ type, isOpen, onClose }) => {
  const { components, currentUser, addInventoryMovement } = useApp();
  const [formData, setFormData] = useState({
    componentId: '',
    quantity: 1,
    reason: '',
    project: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;

    addInventoryMovement({
      componentId: formData.componentId,
      type,
      quantity: formData.quantity,
      user: currentUser?.name || '',
      reason: formData.reason,
      project: formData.project,
    });

    // Reset form
    setFormData({
      componentId: '',
      quantity: 1,
      reason: '',
      project: '',
    });
    onClose();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'quantity' ? parseInt(value) || 0 : value
    }));
  };

  const selectedComponent = components.find(c => c.id === formData.componentId);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl max-w-md w-full">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center">
            {type === 'inward' ? (
              <Plus className="text-green-600 mr-2" size={24} />
            ) : (
              <Minus className="text-red-600 mr-2" size={24} />
            )}
            <h2 className="text-xl font-semibold text-gray-900 capitalize">
              {type} Inventory
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200"
          >
            <X size={20} className="text-gray-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Component *
            </label>
            <select
              name="componentId"
              value={formData.componentId}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            >
              <option value="">Select Component</option>
              {components.map(component => (
                <option key={component.id} value={component.id}>
                  {component.name} - {component.partNumber} (Stock: {component.quantity})
                </option>
              ))}
            </select>
          </div>

          {selectedComponent && (
            <div className="bg-gray-50 rounded-lg p-4">
              <h4 className="font-medium text-gray-900 mb-2">Component Details</h4>
              <div className="text-sm text-gray-600 space-y-1">
                <p><span className="font-medium">Location:</span> {selectedComponent.location}</p>
                <p><span className="font-medium">Current Stock:</span> {selectedComponent.quantity}</p>
                <p><span className="font-medium">Unit Price:</span> ₹{selectedComponent.unitPrice}</p>
                {type === 'outward' && selectedComponent.quantity < formData.quantity && (
                  <p className="text-red-600 font-medium">⚠️ Insufficient stock available</p>
                )}
              </div>
            </div>
          )}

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
              min="1"
              max={type === 'outward' && selectedComponent ? selectedComponent.quantity : undefined}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Reason *
            </label>
            <textarea
              name="reason"
              value={formData.reason}
              onChange={handleChange}
              rows={3}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder={`Reason for ${type}...`}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Project (Optional)
            </label>
            <input
              type="text"
              name="project"
              value={formData.project}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Project name..."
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
              disabled={type === 'outward' && selectedComponent && selectedComponent.quantity < formData.quantity}
              className={`flex-1 px-6 py-3 text-white rounded-lg transition-colors duration-200 ${
                type === 'inward'
                  ? 'bg-green-600 hover:bg-green-700'
                  : 'bg-red-600 hover:bg-red-700'
              } disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              {type === 'inward' ? 'Add to Inventory' : 'Remove from Inventory'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default MovementForm;