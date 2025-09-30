import { Star, TrendingUp, TrendingDown, Users, MessageSquare } from 'lucide-react';
import Chart from '../ui/Chart';

export default function SatisfactionScores() {
  const satisfactionData = [
    { period: 'This Week', score: 4.8, responses: 156, change: '+0.2' },
    { period: 'Last Week', score: 4.6, responses: 142, change: '+0.1' },
    { period: 'This Month', score: 4.7, responses: 634, change: '+0.3' },
    { period: 'Last Month', score: 4.4, responses: 598, change: '-0.1' }
  ];

  const categoryScores = [
    { category: 'Technical Support', score: 4.9, responses: 89, trend: 'up' },
    { category: 'Billing Support', score: 4.6, responses: 67, trend: 'up' },
    { category: 'General Inquiry', score: 4.8, responses: 123, trend: 'down' },
    { category: 'Product Support', score: 4.7, responses: 45, trend: 'up' }
  ];

  const recentFeedback = [
    {
      customer: 'John Smith',
      rating: 5,
      comment: 'Excellent service! The agent was very helpful and resolved my issue quickly.',
      agent: 'Sarah Johnson',
      date: '2024-01-15 10:30 AM',
      category: 'Technical Support'
    },
    {
      customer: 'Emma Wilson',
      rating: 4,
      comment: 'Good support, but had to wait a bit longer than expected.',
      agent: 'Mike Chen',
      date: '2024-01-15 09:45 AM',
      category: 'Billing Support'
    },
    {
      customer: 'Michael Brown',
      rating: 5,
      comment: 'Amazing experience! Very professional and knowledgeable staff.',
      agent: 'Alex Rodriguez',
      date: '2024-01-15 09:15 AM',
      category: 'Product Support'
    },
    {
      customer: 'Sarah Davis',
      rating: 3,
      comment: 'Issue was resolved but the process could be more streamlined.',
      agent: 'Lisa Wang',
      date: '2024-01-15 08:30 AM',
      category: 'General Inquiry'
    }
  ];

  const renderStars = (rating: number) => {
    return [...Array(5)].map((_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
        }`}
      />
    ));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold text-text">Customer Satisfaction</h2>
        <div className="flex items-center space-x-2 text-sm text-textSecondary">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span>Real-time CSAT tracking</span>
        </div>
      </div>

      {/* Overall CSAT Score */}
      <div className="bg-surface rounded-xl border border-border p-8 text-center">
        <div className="flex items-center justify-center space-x-4 mb-4">
          <div className="text-6xl font-bold text-primary">4.8</div>
          <div className="flex flex-col items-start">
            <div className="flex items-center space-x-1 mb-2">
              {renderStars(5)}
            </div>
            <div className="flex items-center space-x-2">
              <TrendingUp className="w-4 h-4 text-green-600" />
              <span className="text-green-600 font-medium">+0.2 from last week</span>
            </div>
          </div>
        </div>
        <p className="text-textSecondary">Based on 156 responses this week</p>
      </div>

      {/* Period Comparison */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {satisfactionData.map((data, index) => (
          <div key={index} className="bg-surface rounded-xl border border-border p-6">
            <h3 className="text-lg font-semibold text-text mb-3">{data.period}</h3>
            <div className="flex items-center space-x-2 mb-2">
              <span className="text-3xl font-bold text-primary">{data.score}</span>
              <div className="flex items-center space-x-1">
                {renderStars(Math.round(data.score))}
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-textSecondary">{data.responses} responses</span>
              <span className={`text-sm font-medium ${
                data.change.startsWith('+') ? 'text-green-600' : 'text-red-600'
              }`}>
                {data.change}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* CSAT Trend Chart */}
        <div className="bg-surface rounded-xl border border-border p-6">
          <h3 className="text-lg font-semibold text-text mb-4">CSAT Trend (Last 30 Days)</h3>
          <Chart type="line" />
        </div>

        {/* Category Breakdown */}
        <div className="bg-surface rounded-xl border border-border p-6">
          <h3 className="text-lg font-semibold text-text mb-4">Satisfaction by Category</h3>
          <div className="space-y-4">
            {categoryScores.map((category, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-text">{category.category}</span>
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-bold text-primary">{category.score}</span>
                      {category.trend === 'up' ? (
                        <TrendingUp className="w-4 h-4 text-green-600" />
                      ) : (
                        <TrendingDown className="w-4 h-4 text-red-600" />
                      )}
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-1">
                      {renderStars(Math.round(category.score))}
                    </div>
                    <span className="text-xs text-textSecondary">{category.responses} responses</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Feedback */}
      <div className="bg-surface rounded-xl border border-border p-6">
        <h3 className="text-lg font-semibold text-text mb-4">Recent Customer Feedback</h3>
        <div className="space-y-4">
          {recentFeedback.map((feedback, index) => (
            <div key={index} className="border border-border rounded-lg p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                    <Users className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-medium text-text">{feedback.customer}</p>
                    <div className="flex items-center space-x-2">
                      <div className="flex items-center space-x-1">
                        {renderStars(feedback.rating)}
                      </div>
                      <span className="text-sm text-textSecondary">•</span>
                      <span className="text-sm text-textSecondary">{feedback.date}</span>
                    </div>
                  </div>
                </div>
                <span className="px-2 py-1 text-xs font-medium bg-gray-100 text-gray-800 rounded-full">
                  {feedback.category}
                </span>
              </div>
              
              <div className="flex items-start space-x-3">
                <MessageSquare className="w-4 h-4 text-textSecondary mt-1 flex-shrink-0" />
                <div className="flex-1">
                  <p className="text-sm text-text mb-2">{feedback.comment}</p>
                  <p className="text-xs text-textSecondary">Handled by: {feedback.agent}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
