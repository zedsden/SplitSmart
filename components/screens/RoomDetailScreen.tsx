import { motion } from "motion/react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { Badge } from "../ui/badge";
import { Progress } from "../ui/progress";
import { ArrowLeft, Plus, Receipt, Users, DollarSign, Calendar, MoreVertical } from "lucide-react";

interface RoomDetailScreenProps {
  roomId: string;
  onBack: () => void;
  onOpenModal: (modal: string) => void;
}

const roomData = {
  "nyc-trip": {
    name: "NYC Trip 2024",
    description: "Weekend getaway adventures",
    members: [
      { id: "SK", name: "Sarah Kim", balance: -32.50, avatar: "SK" },
      { id: "AB", name: "Alex Brown", balance: 45.20, avatar: "AB" },
      { id: "MK", name: "Maria Kim", balance: -18.75, avatar: "MK" },
      { id: "DL", name: "David Lee", balance: 25.00, avatar: "DL" },
      { id: "RW", name: "Rachel Wang", balance: -18.95, avatar: "RW" }
    ],
    totalExpenses: 1247.50,
    transactions: [
      {
        id: 1,
        title: "Hotel Booking",
        amount: 450.00,
        paidBy: "Alex Brown",
        paidByAvatar: "AB",
        date: "Mar 15",
        category: "accommodation",
        participants: ["SK", "AB", "MK", "DL", "RW"]
      },
      {
        id: 2,
        title: "Dinner at Tony's",
        amount: 127.50,
        paidBy: "David Lee",
        paidByAvatar: "DL",
        date: "Mar 14",
        category: "food",
        participants: ["SK", "AB", "MK", "DL"]
      },
      {
        id: 3,
        title: "Taxi to Times Square",
        amount: 25.00,
        paidBy: "Sarah Kim",
        paidByAvatar: "SK",
        date: "Mar 14",
        category: "transport",
        participants: ["SK", "MK", "RW"]
      },
      {
        id: 4,
        title: "Broadway Show Tickets",
        amount: 645.00,
        paidBy: "Rachel Wang",
        paidByAvatar: "RW",
        date: "Mar 13",
        category: "entertainment",
        participants: ["SK", "AB", "MK", "DL", "RW"]
      }
    ]
  }
};

export function RoomDetailScreen({ roomId, onBack, onOpenModal }: RoomDetailScreenProps) {
  const room = roomData[roomId as keyof typeof roomData];
  
  if (!room) {
    return <div>Room not found</div>;
  }

  const getCategoryEmoji = (category: string) => {
    switch (category) {
      case 'accommodation': return '🏨';
      case 'food': return '🍽️';
      case 'transport': return '🚗';
      case 'entertainment': return '🎭';
      default: return '📝';
    }
  };

  const currentUserBalance = room.members.find(m => m.id === "SK")?.balance || 0;

  return (
    <div className="pb-20">
      {/* Header */}
      <div className="px-4 pt-12 pb-6 bg-card border-b">
        <div className="flex items-center space-x-4 mb-4">
          <Button variant="ghost" size="icon" onClick={onBack}>
            <ArrowLeft size={20} />
          </Button>
          <div className="flex-1">
            <h1 className="text-2xl font-bold">{room.name}</h1>
            <p className="text-sm text-muted-foreground">{room.description}</p>
          </div>
          <Button variant="ghost" size="icon">
            <MoreVertical size={20} />
          </Button>
        </div>

        {/* Balance Summary */}
        <Card className="gradient-primary text-white p-4 border-0 mb-4">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-white/80 text-sm">Your Balance</p>
              <h2 className="text-2xl font-bold">
                {currentUserBalance >= 0 ? '+' : ''}${currentUserBalance.toFixed(2)}
              </h2>
            </div>
            <div className="text-right">
              <p className="text-white/80 text-sm">Group Total</p>
              <p className="text-xl font-bold">${room.totalExpenses.toFixed(2)}</p>
            </div>
          </div>
          <div className="flex space-x-2">
            <Button
              onClick={() => onOpenModal('addExpense')}
              size="sm"
              className="bg-white/20 hover:bg-white/30 text-white border-0"
            >
              <Plus size={16} className="mr-1" />
              Add Expense
            </Button>
            <Button
              onClick={() => onOpenModal('settleUp')}
              size="sm"
              variant="outline"
              className="border-white/30 text-white hover:bg-white/20"
            >
              Settle Up
            </Button>
          </div>
        </Card>

        {/* Members */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold flex items-center">
              <Users size={16} className="mr-2" />
              Members ({room.members.length})
            </h3>
            <Button variant="ghost" size="sm">Add Member</Button>
          </div>
          <div className="flex space-x-2 overflow-x-auto pb-2">
            {room.members.map((member) => (
              <div key={member.id} className="flex flex-col items-center space-y-1 min-w-0">
                <Avatar className="w-12 h-12">
                  <AvatarFallback>{member.avatar}</AvatarFallback>
                </Avatar>
                <div className="text-center">
                  <p className="text-xs font-medium truncate w-16">{member.name.split(' ')[0]}</p>
                  <Badge 
                    variant={member.balance === 0 ? "secondary" : member.balance > 0 ? "default" : "destructive"}
                    className="text-xs"
                  >
                    {member.balance === 0 ? "Even" : 
                     member.balance > 0 ? `+${member.balance.toFixed(0)}` : 
                     `${member.balance.toFixed(0)}`}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Transactions */}
      <div className="px-4 py-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold">Recent Expenses</h3>
          <Button variant="ghost" size="sm" className="text-primary">View All</Button>
        </div>

        <div className="space-y-3">
          {room.transactions.map((transaction, index) => (
            <motion.div
              key={transaction.id}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
            >
              <Card className="p-4 border-0 shadow-sm">
                <div className="flex items-start space-x-3">
                  <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center text-lg">
                    {getCategoryEmoji(transaction.category)}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-semibold">{transaction.title}</h4>
                      <span className="font-bold">${transaction.amount.toFixed(2)}</span>
                    </div>
                    
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <Avatar className="w-5 h-5">
                          <AvatarFallback className="text-xs">{transaction.paidByAvatar}</AvatarFallback>
                        </Avatar>
                        <span className="text-sm text-muted-foreground">
                          Paid by {transaction.paidBy}
                        </span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Calendar size={12} className="text-muted-foreground" />
                        <span className="text-sm text-muted-foreground">{transaction.date}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex -space-x-1">
                        {transaction.participants.slice(0, 3).map((participant, idx) => (
                          <Avatar key={idx} className="w-6 h-6 border border-background">
                            <AvatarFallback className="text-xs">{participant}</AvatarFallback>
                          </Avatar>
                        ))}
                        {transaction.participants.length > 3 && (
                          <div className="w-6 h-6 rounded-full bg-muted border border-background flex items-center justify-center">
                            <span className="text-xs text-muted-foreground">
                              +{transaction.participants.length - 3}
                            </span>
                          </div>
                        )}
                      </div>
                      <span className="text-sm font-medium text-primary">
                        ${(transaction.amount / transaction.participants.length).toFixed(2)} each
                      </span>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Floating Action Button */}
      <div className="fixed bottom-24 right-4">
        <Button
          onClick={() => onOpenModal('addExpense')}
          size="lg"
          className="w-14 h-14 rounded-full gradient-primary text-white shadow-lg"
        >
          <Plus size={24} />
        </Button>
      </div>
    </div>
  );
}