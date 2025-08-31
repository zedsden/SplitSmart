import { motion } from "motion/react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { Plus, CreditCard, Smartphone, Building, ArrowUpRight, ArrowDownLeft, CheckCircle, Clock, AlertCircle } from "lucide-react";

interface PaymentsScreenProps {
  onOpenModal: (modal: string) => void;
}

const paymentMethods = [
  {
    id: 1,
    type: "card",
    name: "Chase Sapphire",
    last4: "4532",
    brand: "visa",
    isDefault: true,
    color: "gradient-primary"
  },
  {
    id: 2,
    type: "card",
    name: "Bank of America",
    last4: "8901",
    brand: "mastercard",
    isDefault: false,
    color: "gradient-secondary"
  },
  {
    id: 3,
    type: "bank",
    name: "Wells Fargo Checking",
    last4: "7654",
    brand: "bank",
    isDefault: false,
    color: "gradient-accent"
  }
];

const transactions = [
  {
    id: 1,
    type: "sent",
    recipient: "Alex Brown",
    recipientAvatar: "AB",
    amount: 45.20,
    status: "completed",
    date: "Today, 2:30 PM",
    description: "NYC Trip settlement"
  },
  {
    id: 2,
    type: "received",
    recipient: "David Lee",
    recipientAvatar: "DL",
    amount: 25.00,
    status: "completed",
    date: "Yesterday, 6:45 PM",
    description: "Dinner split payment"
  },
  {
    id: 3,
    type: "sent",
    recipient: "Maria Kim",
    recipientAvatar: "MK",
    amount: 18.75,
    status: "pending",
    date: "Mar 13, 3:20 PM",
    description: "Weekend Squad expenses"
  },
  {
    id: 4,
    type: "received",
    recipient: "Rachel Wang",
    recipientAvatar: "RW",
    amount: 32.50,
    status: "failed",
    date: "Mar 12, 1:15 PM",
    description: "Grocery shopping"
  }
];

export function PaymentsScreen({ onOpenModal }: PaymentsScreenProps) {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle className="text-green-500" size={16} />;
      case 'pending': return <Clock className="text-yellow-500" size={16} />;
      case 'failed': return <AlertCircle className="text-red-500" size={16} />;
      default: return null;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed': return <Badge className="bg-green-100 text-green-700 hover:bg-green-100">Completed</Badge>;
      case 'pending': return <Badge className="bg-yellow-100 text-yellow-700 hover:bg-yellow-100">Pending</Badge>;
      case 'failed': return <Badge variant="destructive">Failed</Badge>;
      default: return null;
    }
  };

  return (
    <div className="pb-20 px-4">
      {/* Header */}
      <div className="pt-12 pb-6">
        <h1 className="text-3xl font-bold mb-2">Payments</h1>
        <p className="text-muted-foreground">Manage your payment methods and transactions</p>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <Button 
            onClick={() => onOpenModal('sendMoney')}
            className="w-full h-16 gradient-primary text-white border-0 flex-col"
          >
            <ArrowUpRight size={24} className="mb-1" />
            <span className="text-sm">Send Money</span>
          </Button>
        </motion.div>
        
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.6 }}
        >
          <Button 
            onClick={() => onOpenModal('requestMoney')}
            variant="outline"
            className="w-full h-16 flex-col hover:bg-accent"
          >
            <ArrowDownLeft size={24} className="mb-1" />
            <span className="text-sm">Request Money</span>
          </Button>
        </motion.div>
      </div>

      {/* Payment Methods */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="mb-6"
      >
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold">Payment Methods</h3>
          <Button 
            onClick={() => onOpenModal('addPaymentMethod')}
            variant="ghost" 
            size="sm" 
            className="text-primary"
          >
            <Plus size={16} className="mr-1" />
            Add
          </Button>
        </div>

        <div className="space-y-3">
          {paymentMethods.map((method, index) => (
            <motion.div
              key={method.id}
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
            >
              <Card className="p-4 border-0 shadow-sm">
                <div className="flex items-center space-x-3">
                  <div className={`w-12 h-12 rounded-xl ${method.color} flex items-center justify-center text-white`}>
                    {method.type === 'card' ? <CreditCard size={20} /> : 
                     method.type === 'bank' ? <Building size={20} /> : 
                     <Smartphone size={20} />}
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="font-semibold">{method.name}</h4>
                      {method.isDefault && (
                        <Badge variant="secondary" className="text-xs">Default</Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {method.type === 'card' ? `•••• •••• •••• ${method.last4}` : 
                       method.type === 'bank' ? `Account •••${method.last4}` :
                       `Phone •••${method.last4}`}
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Transaction History */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.6 }}
      >
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold">Recent Transactions</h3>
          <Button variant="ghost" size="sm" className="text-primary">View All</Button>
        </div>

        <div className="space-y-3">
          {transactions.map((transaction, index) => (
            <motion.div
              key={transaction.id}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
            >
              <Card className="p-4 border-0 shadow-sm">
                <div className="flex items-start space-x-3">
                  <div className="relative">
                    <Avatar className="w-10 h-10">
                      <AvatarFallback>{transaction.recipientAvatar}</AvatarFallback>
                    </Avatar>
                    <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-background rounded-full flex items-center justify-center">
                      {transaction.type === 'sent' ? (
                        <ArrowUpRight className="text-red-500" size={12} />
                      ) : (
                        <ArrowDownLeft className="text-green-500" size={12} />
                      )}
                    </div>
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center space-x-2">
                        <h4 className="font-semibold">{transaction.recipient}</h4>
                        {getStatusIcon(transaction.status)}
                      </div>
                      <span className={`font-bold ${
                        transaction.type === 'sent' ? 'text-foreground' : 'text-green-600'
                      }`}>
                        {transaction.type === 'sent' ? '-' : '+'}${transaction.amount.toFixed(2)}
                      </span>
                    </div>
                    
                    <p className="text-sm text-muted-foreground mb-2">{transaction.description}</p>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">{transaction.date}</span>
                      {getStatusBadge(transaction.status)}
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Floating Payment Button */}
      <div className="fixed bottom-24 right-4">
        <Button
          onClick={() => onOpenModal('sendMoney')}
          size="lg"
          className="w-14 h-14 rounded-full gradient-secondary text-white shadow-lg"
        >
          <CreditCard size={20} />
        </Button>
      </div>
    </div>
  );
}