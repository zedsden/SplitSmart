import { motion } from "motion/react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Progress } from "../ui/progress";
import { PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, ResponsiveContainer, BarChart, Bar } from "recharts";
import { TrendingUp, TrendingDown, Brain, Lightbulb, Calendar, DollarSign, Users, ArrowUpRight } from "lucide-react";

interface AIInsightsScreenProps {
  isDark: boolean;
}

const spendingByCategory = [
  { name: "Food & Dining", value: 45, amount: 567.80, color: "#3b82f6" },
  { name: "Transportation", value: 20, amount: 252.40, color: "#06b6d4" },
  { name: "Entertainment", value: 18, amount: 227.10, color: "#8b5cf6" },
  { name: "Shopping", value: 12, amount: 151.60, color: "#f59e0b" },
  { name: "Bills & Utilities", value: 5, amount: 63.10, color: "#ef4444" }
];

const monthlyTrends = [
  { month: "Jan", amount: 892, predicted: 850 },
  { month: "Feb", amount: 1045, predicted: 980 },
  { month: "Mar", amount: 1262, predicted: 1200 },
  { month: "Apr", amount: 0, predicted: 1150 },
  { month: "May", amount: 0, predicted: 1300 },
  { month: "Jun", amount: 0, predicted: 1400 }
];

const weeklySpending = [
  { day: "Mon", amount: 45 },
  { day: "Tue", amount: 78 },
  { day: "Wed", amount: 32 },
  { day: "Thu", amount: 95 },
  { day: "Fri", amount: 120 },
  { day: "Sat", amount: 156 },
  { day: "Sun", amount: 89 }
];

const aiInsights = [
  {
    id: 1,
    type: "tip",
    title: "Dining Overspending Alert",
    description: "You've spent 23% more on dining this month compared to last month. Consider setting a weekly dining budget.",
    impact: "high",
    icon: TrendingUp,
    color: "text-red-500"
  },
  {
    id: 2,
    type: "insight",
    title: "Transportation Savings",
    description: "Great job! You've reduced transportation costs by 15% by splitting more Uber rides with friends.",
    impact: "positive",
    icon: TrendingDown,
    color: "text-green-500"
  },
  {
    id: 3,
    type: "suggestion",
    title: "Group Efficiency",
    description: "Your 'Weekend Squad' group settles payments 40% faster than average. Consider using this approach with other groups.",
    impact: "medium",
    icon: Users,
    color: "text-blue-500"
  },
  {
    id: 4,
    type: "prediction",
    title: "Monthly Forecast",
    description: "Based on current spending patterns, you're projected to spend $1,150 this month, which is within your typical range.",
    impact: "neutral",
    icon: Calendar,
    color: "text-purple-500"
  }
];

const goals = [
  {
    id: 1,
    title: "Monthly Dining Budget",
    current: 567.80,
    target: 500,
    progress: 114,
    status: "over"
  },
  {
    id: 2,
    title: "Transportation Savings",
    current: 252.40,
    target: 300,
    progress: 84,
    status: "on-track"
  },
  {
    id: 3,
    title: "Group Payments Speed",
    current: 8,
    target: 10,
    progress: 80,
    status: "on-track"
  }
];

const COLORS = ["#3b82f6", "#06b6d4", "#8b5cf6", "#f59e0b", "#ef4444"];

export function AIInsightsScreen({ isDark }: AIInsightsScreenProps) {
  const totalSpending = spendingByCategory.reduce((sum, category) => sum + category.amount, 0);
  const currentMonth = monthlyTrends.find(m => m.amount > 0)?.amount || 0;
  const previousMonth = monthlyTrends[monthlyTrends.findIndex(m => m.amount > 0) - 1]?.amount || 0;
  const monthlyChange = previousMonth > 0 ? ((currentMonth - previousMonth) / previousMonth) * 100 : 0;

  return (
    <div className="pb-20 px-4">
      {/* Header */}
      <div className="pt-12 pb-6">
        <div className="flex items-center space-x-2 mb-2">
          <Brain className="text-primary" size={24} />
          <h1 className="text-3xl font-bold">AI Insights</h1>
        </div>
        <p className="text-muted-foreground">Smart analysis of your spending patterns</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <Card className="p-4 border-0 shadow-sm">
            <div className="flex items-center space-x-2 mb-2">
              <DollarSign className="text-primary" size={16} />
              <span className="text-sm font-medium">This Month</span>
            </div>
            <div className="text-2xl font-bold">${currentMonth.toFixed(2)}</div>
            <div className={`flex items-center space-x-1 text-sm ${
              monthlyChange >= 0 ? 'text-red-500' : 'text-green-500'
            }`}>
              {monthlyChange >= 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
              <span>{Math.abs(monthlyChange).toFixed(1)}% vs last month</span>
            </div>
          </Card>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.6 }}
        >
          <Card className="p-4 border-0 shadow-sm">
            <div className="flex items-center space-x-2 mb-2">
              <Users className="text-primary" size={16} />
              <span className="text-sm font-medium">Active Groups</span>
            </div>
            <div className="text-2xl font-bold">4</div>
            <div className="text-sm text-muted-foreground">2 pending settlements</div>
          </Card>
        </motion.div>
      </div>

      {/* Spending Breakdown */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="mb-6"
      >
        <Card className="p-6 border-0 shadow-sm">
          <h3 className="font-semibold mb-4">Spending by Category</h3>
          
          <div className="h-48 mb-4">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={spendingByCategory}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={80}
                  dataKey="value"
                >
                  {spendingByCategory.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-2">
            {spendingByCategory.map((category, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div 
                    className="w-3 h-3 rounded-full" 
                    style={{ backgroundColor: category.color }}
                  ></div>
                  <span className="text-sm">{category.name}</span>
                </div>
                <div className="text-right">
                  <div className="text-sm font-semibold">${category.amount.toFixed(2)}</div>
                  <div className="text-xs text-muted-foreground">{category.value}%</div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </motion.div>

      {/* Monthly Trends */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="mb-6"
      >
        <Card className="p-6 border-0 shadow-sm">
          <h3 className="font-semibold mb-4">Monthly Trends & Predictions</h3>
          
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlyTrends}>
                <XAxis dataKey="month" axisLine={false} tickLine={false} />
                <YAxis hide />
                <Line 
                  type="monotone" 
                  dataKey="amount" 
                  stroke="#3b82f6" 
                  strokeWidth={3}
                  dot={{ fill: "#3b82f6", strokeWidth: 2, r: 4 }}
                  connectNulls={false}
                />
                <Line 
                  type="monotone" 
                  dataKey="predicted" 
                  stroke="#94a3b8" 
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  dot={{ fill: "#94a3b8", strokeWidth: 2, r: 3 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          
          <div className="flex items-center justify-center space-x-6 mt-4">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-blue-500"></div>
              <span className="text-sm">Actual</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-0.5 bg-slate-400"></div>
              <span className="text-sm">Predicted</span>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Weekly Spending */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className="mb-6"
      >
        <Card className="p-6 border-0 shadow-sm">
          <h3 className="font-semibold mb-4">This Week's Spending</h3>
          
          <div className="h-32">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklySpending}>
                <XAxis dataKey="day" axisLine={false} tickLine={false} />
                <YAxis hide />
                <Bar dataKey="amount" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          
          <div className="mt-4 text-center">
            <div className="text-lg font-bold">
              ${weeklySpending.reduce((sum, day) => sum + day.amount, 0)}
            </div>
            <div className="text-sm text-muted-foreground">Total this week</div>
          </div>
        </Card>
      </motion.div>

      {/* Goals Progress */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        className="mb-6"
      >
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold">Your Goals</h3>
          <Button variant="ghost" size="sm" className="text-primary">Manage</Button>
        </div>

        <div className="space-y-3">
          {goals.map((goal, index) => (
            <motion.div
              key={goal.id}
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
            >
              <Card className="p-4 border-0 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-semibold">{goal.title}</h4>
                  <span className={`text-sm font-medium ${
                    goal.status === 'over' ? 'text-red-500' : 'text-green-500'
                  }`}>
                    {goal.progress}%
                  </span>
                </div>
                <Progress 
                  value={Math.min(goal.progress, 100)} 
                  className={`h-2 mb-2 ${
                    goal.status === 'over' ? '[&>div]:bg-red-500' : '[&>div]:bg-green-500'
                  }`}
                />
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>${goal.current.toFixed(2)} current</span>
                  <span>${goal.target.toFixed(2)} target</span>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* AI Tips & Insights */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.6 }}
      >
        <div className="flex items-center space-x-2 mb-3">
          <Lightbulb className="text-primary" size={16} />
          <h3 className="font-semibold">AI Recommendations</h3>
        </div>

        <div className="space-y-3">
          {aiInsights.map((insight, index) => {
            const Icon = insight.icon;
            return (
              <motion.div
                key={insight.id}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
              >
                <Card className="p-4 border-0 shadow-sm">
                  <div className="flex items-start space-x-3">
                    <div className="shrink-0">
                      <Icon className={insight.color} size={20} />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold mb-1">{insight.title}</h4>
                      <p className="text-sm text-muted-foreground mb-2">{insight.description}</p>
                      <div className="flex items-center justify-between">
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          insight.impact === 'high' ? 'bg-red-100 text-red-700' :
                          insight.impact === 'positive' ? 'bg-green-100 text-green-700' :
                          insight.impact === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-gray-100 text-gray-700'
                        }`}>
                          {insight.impact === 'positive' ? 'Good news' : 
                           insight.impact === 'high' ? 'Action needed' :
                           insight.impact === 'medium' ? 'Suggestion' :
                           'Info'}
                        </span>
                        <Button variant="ghost" size="sm" className="text-primary">
                          <ArrowUpRight size={14} />
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}