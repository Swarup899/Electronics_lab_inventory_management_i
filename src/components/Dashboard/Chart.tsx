import React from 'react';

interface ChartProps {
  title: string;
  data: { month: string; count: number; quantity: number }[];
  color: 'blue' | 'green' | 'red' | 'purple';
  type: 'count' | 'quantity';
}

const Chart: React.FC<ChartProps> = ({ title, data, color, type }) => {
  const colorStyles = {
    blue: 'bg-blue-500',
    green: 'bg-green-500',
    red: 'bg-red-500',
    purple: 'bg-purple-500',
  };

  const maxValue = Math.max(...data.map(d => type === 'count' ? d.count : d.quantity));
  
  return (
    <div className="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-lg transition-all duration-200">
      <h3 className="text-lg font-semibold text-gray-900 mb-6">{title}</h3>
      <div className="space-y-4">
        {data.map((item, index) => {
          const value = type === 'count' ? item.count : item.quantity;
          const percentage = maxValue > 0 ? (value / maxValue) * 100 : 0;
          
          return (
            <div key={index} className="flex items-center">
              <div className="w-16 text-sm text-gray-600 font-medium">
                {item.month}
              </div>
              <div className="flex-1 mx-4">
                <div className="bg-gray-200 rounded-full h-6 relative overflow-hidden">
                  <div
                    className={`h-full ${colorStyles[color]} rounded-full transition-all duration-1000 ease-out`}
                    style={{ width: `${percentage}%` }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-xs font-medium text-gray-700">
                      {value}
                    </span>
                  </div>
                </div>
              </div>
              <div className="w-12 text-sm text-gray-900 font-semibold text-right">
                {value}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Chart;