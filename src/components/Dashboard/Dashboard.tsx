import React from 'react';
import { Package, AlertTriangle, TrendingUp, DollarSign, Clock } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import MetricCard from './MetricCard';
import Chart from './Chart';

const Dashboard: React.FC = () => {
  const { getDashboardMetrics, components } = useApp();
  const metrics = getDashboardMetrics();

  const lowStockComponents = components.filter(c => c.quantity <= c.criticalLowThreshold);
  const oldStockComponents = components.filter(c => {
    if (!c.lastMovement) return true;
    const lastMovement = new Date(c.lastMovement);
    const threeMonthsAgo = new Date();
    threeMonthsAgo.setMonth(threeMonthsAgo.getMonth() - 3);
    return lastMovement < threeMonthsAgo;
  });

  return (
    <div className="space-y-6">
      {/* Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Total Components"
          value={metrics.totalComponents}
          icon={Package}
          color="blue"
        />
        <MetricCard
          title="Low Stock Items"
          value={metrics.lowStockCount}
          icon={AlertTriangle}
          color="red"
        />
        <MetricCard
          title="Old Stock Items"
          value={metrics.oldStockCount}
          icon={Clock}
          color="yellow"
        />
        <MetricCard
          title="Total Value"
          value={`₹${metrics.totalValue.toLocaleString()}`}
          icon={DollarSign}
          color="green"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Chart
          title="Monthly Inward Items (Count)"
          data={metrics.monthlyInward}
          color="green"
          type="count"
        />
        <Chart
          title="Monthly Outward Items (Count)"
          data={metrics.monthlyOutward}
          color="red"
          type="count"
        />
      </div>

      {/* Alert Lists */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Low Stock Alert */}
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center mb-4">
            <AlertTriangle className="text-red-500 mr-2" size={20} />
            <h3 className="text-lg font-semibold text-gray-900">Critical Low Stock</h3>
          </div>
          <div className="space-y-3 max-h-64 overflow-y-auto">
            {lowStockComponents.length === 0 ? (
              <p className="text-gray-500 text-sm">No items with critically low stock</p>
            ) : (
              lowStockComponents.slice(0, 10).map((component) => (
                <div key={component.id} className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900 text-sm">{component.name}</p>
                    <p className="text-xs text-gray-600">{component.location}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-red-600">{component.quantity}</p>
                    <p className="text-xs text-gray-500">/ {component.criticalLowThreshold}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Old Stock Alert */}
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center mb-4">
            <Clock className="text-yellow-500 mr-2" size={20} />
            <h3 className="text-lg font-semibold text-gray-900">Old Stock (3+ Months)</h3>
          </div>
          <div className="space-y-3 max-h-64 overflow-y-auto">
            {oldStockComponents.length === 0 ? (
              <p className="text-gray-500 text-sm">No old stock items</p>
            ) : (
              oldStockComponents.slice(0, 10).map((component) => (
                <div key={component.id} className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900 text-sm">{component.name}</p>
                    <p className="text-xs text-gray-600">{component.location}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-yellow-600">{component.quantity}</p>
                    <p className="text-xs text-gray-500">
                      {component.lastMovement 
                        ? new Date(component.lastMovement).toLocaleDateString()
                        : 'Never used'
                      }
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;