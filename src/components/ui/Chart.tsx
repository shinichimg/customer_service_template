import { useMemo } from 'react';

interface ChartProps {
  type: 'line' | 'bar' | 'doughnut' | 'area';
  data?: any;
  height?: number;
}

export default function Chart({ type, height = 200 }: ChartProps) {
  const chartData = useMemo(() => {
    // Generate sample data based on chart type
    switch (type) {
      case 'line':
        return {
          labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
          datasets: [
            {
              label: 'Response Time',
              data: [1.2, 1.8, 1.5, 2.1, 1.9, 1.4, 1.6],
              color: '#7F56D9'
            },
            {
              label: 'Resolution Rate',
              data: [95, 97, 94, 96, 98, 95, 97],
              color: '#22c55e'
            }
          ]
        };
      case 'bar':
        return {
          labels: ['Alex', 'Maria', 'James', 'Sarah', 'David', 'Lisa'],
          datasets: [
            {
              label: 'Active Tickets',
              data: [23, 19, 17, 21, 15, 20],
              color: '#7F56D9'
            }
          ]
        };
      case 'doughnut':
        return {
          labels: ['Resolved', 'In Progress', 'Pending'],
          datasets: [
            {
              data: [65, 25, 10],
              colors: ['#22c55e', '#f59e0b', '#ef4444']
            }
          ]
        };
      case 'area':
        return {
          labels: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00', '24:00'],
          datasets: [
            {
              label: 'Ticket Volume',
              data: [12, 8, 15, 28, 35, 22, 18],
              color: '#7F56D9'
            }
          ]
        };
      default:
        return { labels: [], datasets: [] };
    }
  }, [type]);

  const renderLineChart = () => {
    const maxValue = Math.max(...chartData.datasets.flatMap(d => d.data));
    const points = chartData.datasets.map((dataset) =>
      dataset.data.map((value, index) => ({
        x: (index / (chartData.labels.length - 1)) * 100,
        y: 100 - (value / maxValue) * 80,
        value,
        color: (dataset as any).color
      }))
    );

    return (
      <svg width="100%" height={height} className="overflow-visible">
        {/* Grid lines */}
        {[0, 25, 50, 75, 100].map(y => (
          <line
            key={y}
            x1="0"
            y1={`${y}%`}
            x2="100%"
            y2={`${y}%`}
            stroke="#e5e5e5"
            strokeWidth="1"
          />
        ))}

        {/* Data lines */}
        {points.map((datasetPoints, datasetIndex) => (
          <g key={datasetIndex}>
            <polyline
              fill="none"
              stroke={datasetPoints[0]?.color}
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              points={datasetPoints.map(p => `${p.x},${p.y}`).join(' ')}
            />
            {/* Data points */}
            {datasetPoints.map((point, pointIndex) => (
              <circle
                key={pointIndex}
                cx={`${point.x}%`}
                cy={`${point.y}%`}
                r="4"
                fill={point.color}
                stroke="white"
                strokeWidth="2"
                className="hover:r-6 transition-all cursor-pointer"
              />
            ))}
          </g>
        ))}

        {/* X-axis labels */}
        {chartData.labels.map((label, index) => (
          <text
            key={index}
            x={`${(index / (chartData.labels.length - 1)) * 100}%`}
            y="100%"
            dy="20"
            textAnchor="middle"
            className="text-xs fill-textSecondary"
          >
            {label}
          </text>
        ))}
      </svg>
    );
  };

  const renderBarChart = () => {
    const maxValue = Math.max(...chartData.datasets[0].data);
    const barWidth = 70 / chartData.labels.length;
    const chartHeight = height - 30; // Reserve space for labels

    return (
      <div className="w-full relative" style={{ height }}>
        <svg width="100%" height={chartHeight} viewBox="0 0 100 85" preserveAspectRatio="none" className="absolute top-0">
          {/* Grid lines */}
          {[0, 25, 50, 75].map(y => (
            <line
              key={y}
              x1="5"
              y1={`${y + 10}%`}
              x2="95"
              y2={`${y + 10}%`}
              stroke="#e5e5e5"
              strokeWidth="0.5"
            />
          ))}

          {/* Bars */}
          {chartData.datasets[0].data.map((value, index) => {
            const barHeight = (value / maxValue) * 65; // Use 65% of available height
            const x = 5 + (index * (90 / chartData.labels.length)) + (90 / chartData.labels.length - barWidth) / 2;
            const y = 75 - barHeight; // Position from bottom, accounting for padding

            return (
              <rect
                key={index}
                x={`${x}%`}
                y={`${y}%`}
                width={`${barWidth}%`}
                height={`${barHeight}%`}
                fill={(chartData.datasets[0] as any).color}
                rx="2"
                className="hover:opacity-80 transition-opacity cursor-pointer"
              />
            );
          })}
        </svg>
        
        {/* X-axis labels */}
        <div className="absolute bottom-0 left-0 right-0 flex justify-between px-2">
          {chartData.labels.map((label, index) => (
            <div
              key={index}
              className="text-xs text-textSecondary text-center flex-1"
              style={{ 
                marginLeft: index === 0 ? '2%' : '0',
                marginRight: index === chartData.labels.length - 1 ? '2%' : '0'
              }}
            >
              {label}
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderDoughnutChart = () => {
    const total = chartData.datasets[0].data.reduce((sum: number, value: number) => sum + value, 0);
    let currentAngle = 0;
    const radius = 60;
    const centerX = 50;
    const centerY = 50;

    return (
      <div className="flex items-center justify-center">
        <svg width={radius * 2.5} height={radius * 2.5} viewBox="0 0 120 120">
          {chartData.datasets[0].data.map((value: number, index: number) => {
            const percentage = value / total;
            const angle = percentage * 360;
            const startAngle = currentAngle;
            const endAngle = currentAngle + angle;

            const x1 = centerX + radius * Math.cos((startAngle - 90) * Math.PI / 180);
            const y1 = centerY + radius * Math.sin((startAngle - 90) * Math.PI / 180);
            const x2 = centerX + radius * Math.cos((endAngle - 90) * Math.PI / 180);
            const y2 = centerY + radius * Math.sin((endAngle - 90) * Math.PI / 180);

            const largeArcFlag = angle > 180 ? 1 : 0;

            const pathData = [
              `M ${centerX} ${centerY}`,
              `L ${x1} ${y1}`,
              `A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2}`,
              'Z'
            ].join(' ');

            currentAngle += angle;

            return (
              <path
                key={index}
                d={pathData}
                fill={(chartData.datasets[0] as any).colors[index]}
                className="hover:opacity-80 transition-opacity cursor-pointer"
              />
            );
          })}

          {/* Center circle */}
          <circle
            cx={centerX}
            cy={centerY}
            r="25"
            fill="white"
            stroke="#e5e5e5"
            strokeWidth="2"
          />
        </svg>

        {/* Legend */}
        <div className="ml-6 space-y-2">
          {chartData.labels.map((label: string, index: number) => (
            <div key={index} className="flex items-center space-x-2">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: (chartData.datasets[0] as any).colors[index] }}
              />
              <span className="text-sm text-text">{label}</span>
              <span className="text-sm text-textSecondary">
                {chartData.datasets[0].data[index]}%
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderAreaChart = () => {
    const maxValue = Math.max(...chartData.datasets[0].data);
    const points = chartData.datasets[0].data.map((value: number, index: number) => ({
      x: (index / (chartData.labels.length - 1)) * 100,
      y: 100 - (value / maxValue) * 80
    }));

    const pathData = [
      `M 0,100`,
      ...points.map(p => `L ${p.x},${p.y}`),
      `L 100,100`,
      'Z'
    ].join(' ');

    return (
      <svg width="100%" height={height} className="overflow-visible">
        {/* Grid lines */}
        {[0, 25, 50, 75, 100].map(y => (
          <line
            key={y}
            x1="0"
            y1={`${y}%`}
            x2="100%"
            y2={`${y}%`}
            stroke="#e5e5e5"
            strokeWidth="1"
          />
        ))}

        {/* Area fill */}
        <path
          d={pathData}
          fill={`${(chartData.datasets[0] as any).color}20`}
          stroke={(chartData.datasets[0] as any).color}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Data points */}
        {points.map((point, index) => (
          <circle
            key={index}
            cx={`${point.x}%`}
            cy={`${point.y}%`}
            r="4"
            fill={(chartData.datasets[0] as any).color}
            stroke="white"
            strokeWidth="2"
            className="hover:r-6 transition-all cursor-pointer"
          />
        ))}

        {/* X-axis labels */}
        {chartData.labels.map((label: string, index: number) => (
          <text
            key={index}
            x={`${(index / (chartData.labels.length - 1)) * 100}%`}
            y="100%"
            dy="20"
            textAnchor="middle"
            className="text-xs fill-textSecondary"
          >
            {label}
          </text>
        ))}
      </svg>
    );
  };

  const renderChart = () => {
    switch (type) {
      case 'line':
        return renderLineChart();
      case 'bar':
        return renderBarChart();
      case 'doughnut':
        return renderDoughnutChart();
      case 'area':
        return renderAreaChart();
      default:
        return <div className="flex items-center justify-center h-full text-textSecondary">Chart type not supported</div>;
    }
  };

  return (
    <div className="w-full" style={{ height }}>
      {renderChart()}
    </div>
  );
}
