import { motion } from "motion/react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { Plus, ArrowUpRight, ArrowDownLeft, Bell, Eye, EyeOff } from "lucide-react";
import { useState } from "react";

interface HomeScreenProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenModal: (modal: string) => void;
}

const recentTransactions = [
  {
    id: 1,
    title: "Dinner at Mario's",
    group: "Weekend Squad",
    amount: -24.50,
    date: "Today",
    avatars: ["JS", "MK", "AB"]
  },
  {
    id: 2,
    title: "Uber to Airport",
    group: "NYC Trip",
    amount: -18.00,
    date: "Yesterday",
    avatars: ["DL", "RW"]
  },
  {
    id: 3,
    title: "Payment from Sarah",
    group: "Roommates",
    amount: 45.00,
    date: "2 days ago",
    avatars: ["SK"]
  }
];

const pendingSettlements = [
  { name: "Alex", amount: 32.50, avatar: "AB" },
  { name: "Maria", amount: 18.75, avatar: "MK" },
  { name: "David", amount: -25.00, avatar: "DL" }
];

export function HomeScreen({ isDark, onToggleTheme, onOpenModal }: HomeScreenProps) {
  const [balanceVisible, setBalanceVisible] = useState(true);

  return (
    <div className="pb-20 px-4">
      {/* Header */}
      <div className="flex items-center justify-between pt-12 pb-6">
        <div>
          <h1 className="text-2xl font-bold">Good morning,</h1>
          <p className="text-lg text-muted-foreground">Sarah! 👋</p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="ghost" size="icon" className="relative">
            <Bell size={20} />
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></div>
          </Button>
          <button
            onClick={onToggleTheme}
            className="w-8 h-8 rounded-full bg-muted flex items-center justify-center transition-colors"
          >
            {isDark ? '🌙' : '☀️'}
          </button>
        </div>
      </div>

      {/* Balance Card */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <Card className="gradient-primary text-white p-6 mb-6 border-0">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-white/80 text-sm">Total Balance</p>
              <div className="flex items-center space-x-2">
                {balanceVisible ? (
                  <h2 className="text-3xl font-bold">$1,247.50</h2>
                ) : (
                  <h2 className="text-3xl font-bold">••••••</h2>
                )}
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setBalanceVisible(!balanceVisible)}
                  className="text-white hover:bg-white/20"
                >
                  {balanceVisible ? <EyeOff size={20} /> : <Eye size={20} />}
                </Button>
              </div>
            </div>
          </div>
          
          <div className="flex space-x-4">
            <div className="flex items-center space-x-1">
              <ArrowUpRight size={16} />
              <span className="text-sm">$324 owed to you</span>
            </div>
            <div className="flex items-center space-x-1">
              <ArrowDownLeft size={16} />
              <span className="text-sm">$156 you owe</span>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.6 }}
        >
          <Button 
            onClick={() => onOpenModal('addExpense')}
            className="w-full h-16 gradient-secondary text-white border-0 flex-col"
          >
            <Plus size={24} className="mb-1" />
            <span className="text-sm">Add Expense</span>
          </Button>
        </motion.div>
        
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <Button 
            variant="outline"
            className="w-full h-16 flex-col hover:bg-accent"
          >
            <ArrowUpRight size={24} className="mb-1" />
            <span className="text-sm">Settle Up</span>
          </Button>
        </motion.div>
      </div>

      {/* Pending Settlements */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="mb-6"
      >
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold">Pending Settlements</h3>
          <Button variant="ghost" size="sm" className="text-primary">View All</Button>
        </div>
        
        <Card className="p-4 border-0 shadow-sm">
          <div className="space-y-3">
            {pendingSettlements.map((settlement, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Avatar className="w-8 h-8">
                    <AvatarFallback className="text-xs">{settlement.avatar}</AvatarFallback>
                  </Avatar>
                  <span className="font-medium">{settlement.name}</span>
                </div>
                <div className={`font-semibold ${
                  settlement.amount > 0 ? 'text-green-600' : 'text-red-500'
                }`}>
                  {settlement.amount > 0 ? '+' : ''}${Math.abs(settlement.amount).toFixed(2)}
                </div>
              </div>
            ))}
          </div>
        </Card>
      </motion.div>

      {/* Recent Transactions */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.6 }}
      >
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold">Recent Activity</h3>
          <Button variant="ghost" size="sm" className="text-primary">View All</Button>
        </div>
        
        <div className="space-y-3">
          {recentTransactions.map((transaction) => (
            <Card key={transaction.id} className="p-4 border-0 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-semibold">{transaction.title}</h4>
                    <span className={`font-semibold ${
                      transaction.amount > 0 ? 'text-green-600' : 'text-foreground'
                    }`}>
                      {transaction.amount > 0 ? '+' : '-'}${Math.abs(transaction.amount).toFixed(2)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">{transaction.group}</span>
                    <div className="flex -space-x-2">
                      {transaction.avatars.map((avatar, index) => (
                        <Avatar key={index} className="w-6 h-6 border-2 border-background">
                          <AvatarFallback className="text-xs">{avatar}</AvatarFallback>
                        </Avatar>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </motion.div>
    </div>
  );
}