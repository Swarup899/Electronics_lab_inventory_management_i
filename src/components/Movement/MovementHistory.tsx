import React, { useMemo } from 'react';
import { Calendar, User, Package, FileText, Plus, Minus } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const MovementHistory: React.FC = () => {
  const { movements, components } = useApp();

  const sortedMovements = useMemo(() => {
    return [...movements].sort((a, b) => new Date(b.dateTime).getTime() - new Date(a.dateTime).getTime());
  }, [movements]);

  const getComponentName = (componentId: string) => {
    const component = components.find(c => c.id === componentId);
    return component ? component.name : 'Unknown Component';
  };

  const formatDateTime = (dateTime: string) => {
    return new Date(dateTime).toLocaleString();
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Movement History</h1>
        <p className="text-gray-600 mt-1">{sortedMovements.length} movements recorded</p>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        {sortedMovements.length === 0 ? (
          <div className="p-12 text-center">
            <Package className="mx-auto text-gray-400 mb-4" size={48} />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No Movements Yet</h3>
            <p className="text-gray-600">Inventory movements will appear here</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-200">
            {sortedMovements.map((movement) => (
              <div key={movement.id} className="p-6 hover:bg-gray-50 transition-colors duration-200">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center mb-2">
                      {movement.type === 'inward' ? (
                        <Plus className="text-green-600 mr-2" size={20} />
                      ) : (
                        <Minus className="text-red-600 mr-2" size={20} />
                      )}
                      <h3 className="font-semibold text-gray-900">
                        {getComponentName(movement.componentId)}
                      </h3>
                      <span className={`ml-3 px-2 py-1 rounded-full text-xs font-medium ${
                        movement.type === 'inward'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {movement.type.toUpperCase()}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                      <div className="flex items-center text-gray-600">
                        <Package size={16} className="mr-2" />
                        <span className="font-medium">Quantity:</span>
                        <span className="ml-1 text-gray-900">{movement.quantity}</span>
                      </div>

                      <div className="flex items-center text-gray-600">
                        <User size={16} className="mr-2" />
                        <span className="font-medium">By:</span>
                        <span className="ml-1 text-gray-900">{movement.user}</span>
                      </div>

                      <div className="flex items-center text-gray-600">
                        <Calendar size={16} className="mr-2" />
                        <span className="font-medium">Date:</span>
                        <span className="ml-1 text-gray-900">{formatDateTime(movement.dateTime)}</span>
                      </div>

                      {movement.project && (
                        <div className="flex items-center text-gray-600">
                          <FileText size={16} className="mr-2" />
                          <span className="font-medium">Project:</span>
                          <span className="ml-1 text-gray-900">{movement.project}</span>
                        </div>
                      )}
                    </div>

                    {movement.reason && (
                      <div className="mt-3 p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-start">
                          <FileText size={16} className="text-gray-400 mr-2 mt-0.5" />
                          <div>
                            <span className="text-sm font-medium text-gray-600">Reason:</span>
                            <p className="text-sm text-gray-900 mt-1">{movement.reason}</p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MovementHistory;