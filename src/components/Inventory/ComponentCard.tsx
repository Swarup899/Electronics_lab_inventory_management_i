import React from 'react';
import { MapPin, Package, DollarSign, AlertTriangle, Clock, ExternalLink } from 'lucide-react';
import { Component } from '../../types';

interface ComponentCardProps {
  component: Component;
  onEdit: (component: Component) => void;
  onDelete: (id: string) => void;
  canEdit: boolean;
}

const ComponentCard: React.FC<ComponentCardProps> = ({ component, onEdit, onDelete, canEdit }) => {
  const isLowStock = component.quantity <= component.criticalLowThreshold;
  const isOldStock = () => {
    if (!component.lastMovement) return true;
    const lastMovement = new Date(component.lastMovement);
    const threeMonthsAgo = new Date();
    threeMonthsAgo.setMonth(threeMonthsAgo.getMonth() - 3);
    return lastMovement < threeMonthsAgo;
  };

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      'Resistors': 'bg-blue-100 text-blue-800',
      'Capacitors': 'bg-green-100 text-green-800',
      'Inductors': 'bg-purple-100 text-purple-800',
      'Diodes': 'bg-red-100 text-red-800',
      'Transistors': 'bg-yellow-100 text-yellow-800',
      'Integrated Circuits (ICs)': 'bg-indigo-100 text-indigo-800',
      'Connectors': 'bg-pink-100 text-pink-800',
      'Sensors': 'bg-teal-100 text-teal-800',
      'Microcontrollers/Development Boards': 'bg-orange-100 text-orange-800',
      'Switches/Buttons': 'bg-cyan-100 text-cyan-800',
      'LEDs/Displays': 'bg-emerald-100 text-emerald-800',
      'Cables/Wires': 'bg-lime-100 text-lime-800',
      'Mechanical Parts/Hardware': 'bg-gray-100 text-gray-800',
      'Miscellaneous Lab Supplies': 'bg-slate-100 text-slate-800',
    };
    return colors[category] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-all duration-200 group">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="font-semibold text-gray-900 text-lg group-hover:text-blue-600 transition-colors duration-200">
            {component.name}
          </h3>
          <p className="text-sm text-gray-600 mt-1">{component.manufacturer}</p>
        </div>
        {(isLowStock || isOldStock()) && (
          <div className="flex space-x-2">
            {isLowStock && (
              <div className="p-2 bg-red-100 rounded-lg">
                <AlertTriangle size={16} className="text-red-600" />
              </div>
            )}
            {isOldStock() && (
              <div className="p-2 bg-yellow-100 rounded-lg">
                <Clock size={16} className="text-yellow-600" />
              </div>
            )}
          </div>
        )}
      </div>

      {/* Category */}
      <div className="mb-4">
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getCategoryColor(component.category)}`}>
          {component.category}
        </span>
      </div>

      {/* Part Number and Description */}
      <div className="space-y-2 mb-4">
        <div className="flex items-center text-sm">
          <Package size={14} className="text-gray-400 mr-2" />
          <span className="text-gray-600">Part:</span>
          <span className="ml-2 font-mono text-gray-900">{component.partNumber}</span>
        </div>
        <p className="text-sm text-gray-600 line-clamp-2">{component.description}</p>
      </div>

      {/* Location and Quantity */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="flex items-center text-sm">
          <MapPin size={14} className="text-gray-400 mr-2" />
          <span className="text-gray-900 font-medium">{component.location}</span>
        </div>
        <div className="flex items-center text-sm">
          <Package size={14} className="text-gray-400 mr-2" />
          <span className={`font-bold ${isLowStock ? 'text-red-600' : 'text-gray-900'}`}>
            {component.quantity} units
          </span>
        </div>
      </div>

      {/* Price */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center text-sm">
          <DollarSign size={14} className="text-gray-400 mr-2" />
          <span className="text-gray-600">₹{component.unitPrice}</span>
          <span className="text-gray-400 mx-2">•</span>
          <span className="text-gray-600">Total: ₹{(component.quantity * component.unitPrice).toLocaleString()}</span>
        </div>
      </div>

      {/* Datasheet Link */}
      {component.datasheetLink && (
        <div className="mb-4">
          <a
            href={component.datasheetLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center text-sm text-blue-600 hover:text-blue-800 transition-colors duration-200"
          >
            <ExternalLink size={14} className="mr-1" />
            Datasheet
          </a>
        </div>
      )}

      {/* Actions */}
      {canEdit && (
        <div className="flex space-x-2 pt-4 border-t border-gray-100">
          <button
            onClick={() => onEdit(component)}
            className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 text-sm font-medium"
          >
            Edit
          </button>
          <button
            onClick={() => onDelete(component.id)}
            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors duration-200 text-sm font-medium"
          >
            Delete
          </button>
        </div>
      )}

      {/* Status indicators */}
      {isLowStock && (
        <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-red-800 text-sm font-medium">
            ⚠️ Low Stock Alert - Below threshold of {component.criticalLowThreshold}
          </p>
        </div>
      )}
    </div>
  );
};

export default ComponentCard;