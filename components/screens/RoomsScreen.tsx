import { motion } from "motion/react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { Badge } from "../ui/badge";
import { Plus, Search, MapPin, Users, DollarSign } from "lucide-react";
import { Input } from "../ui/input";

interface RoomsScreenProps {
  onSelectRoom: (roomId: string) => void;
  onOpenModal: (modal: string) => void;
}

const rooms = [
  {
    id: "nyc-trip",
    name: "NYC Trip 2024",
    description: "Weekend getaway adventures",
    members: ["SK", "AB", "MK", "DL", "RW"],
    totalExpenses: 1247.50,
    yourBalance: -32.50,
    lastActivity: "2 hours ago",
    category: "travel",
    color: "gradient-primary"
  },
  {
    id: "roommates",
    name: "Roommates",
    description: "Shared apartment expenses",
    members: ["SK", "JS", "AM"],
    totalExpenses: 892.30,
    yourBalance: 45.00,
    lastActivity: "1 day ago",
    category: "home",
    color: "gradient-secondary"
  },
  {
    id: "weekend-squad",
    name: "Weekend Squad",
    description: "Dinner and entertainment",
    members: ["SK", "MK", "AB", "JS"],
    totalExpenses: 234.80,
    yourBalance: -12.25,
    lastActivity: "Today",
    category: "food",
    color: "gradient-accent"
  },
  {
    id: "office-team",
    name: "Office Team",
    description: "Team lunches and events",
    members: ["SK", "DL", "RW", "AM", "JS", "AB"],
    totalExpenses: 456.70,
    yourBalance: 0,
    lastActivity: "3 days ago",
    category: "work",
    color: "gradient-primary"
  }
];

export function RoomsScreen({ onSelectRoom, onOpenModal }: RoomsScreenProps) {
  return (
    <div className="pb-20 px-4">
      {/* Header */}
      <div className="pt-12 pb-6">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-3xl font-bold">Your Rooms</h1>
          <Button
            onClick={() => onOpenModal('createRoom')}
            size="sm"
            className="gradient-primary text-white"
          >
            <Plus size={16} className="mr-1" />
            New
          </Button>
        </div>
        
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={20} />
          <Input
            placeholder="Search rooms..."
            className="pl-10 h-12 bg-card border-0 shadow-sm"
          />
        </div>
      </div>

      {/* Room Cards */}
      <div className="space-y-4">
        {rooms.map((room, index) => (
          <motion.div
            key={room.id}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: index * 0.1, duration: 0.6 }}
          >
            <Card 
              className="p-4 border-0 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer"
              onClick={() => onSelectRoom(room.id)}
            >
              <div className="flex items-start space-x-4">
                {/* Room Icon */}
                <div className={`w-16 h-16 rounded-2xl ${room.color} flex items-center justify-center text-white shrink-0`}>
                  {room.category === 'travel' && <MapPin size={24} />}
                  {room.category === 'home' && <Users size={24} />}
                  {room.category === 'food' && <span className="text-2xl">🍽️</span>}
                  {room.category === 'work' && <span className="text-2xl">💼</span>}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-bold text-lg">{room.name}</h3>
                      <p className="text-sm text-muted-foreground">{room.description}</p>
                    </div>
                    <Badge 
                      variant={room.yourBalance === 0 ? "secondary" : room.yourBalance > 0 ? "default" : "destructive"}
                      className="ml-2"
                    >
                      {room.yourBalance === 0 ? "Settled" : 
                       room.yourBalance > 0 ? `+$${room.yourBalance.toFixed(2)}` : 
                       `$${Math.abs(room.yourBalance).toFixed(2)}`}
                    </Badge>
                  </div>

                  {/* Members */}
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex -space-x-2">
                      {room.members.slice(0, 4).map((member, idx) => (
                        <Avatar key={idx} className="w-8 h-8 border-2 border-background">
                          <AvatarFallback className="text-xs">{member}</AvatarFallback>
                        </Avatar>
                      ))}
                      {room.members.length > 4 && (
                        <div className="w-8 h-8 rounded-full bg-muted border-2 border-background flex items-center justify-center">
                          <span className="text-xs text-muted-foreground">+{room.members.length - 4}</span>
                        </div>
                      )}
                    </div>
                    <span className="text-sm text-muted-foreground">{room.lastActivity}</span>
                  </div>

                  {/* Stats */}
                  <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                    <div className="flex items-center space-x-1">
                      <DollarSign size={14} />
                      <span>${room.totalExpenses.toFixed(2)} total</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Users size={14} />
                      <span>{room.members.length} members</span>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Create Room Card */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        className="mt-6"
      >
        <Card 
          className="p-6 border-2 border-dashed border-muted hover:border-primary transition-colors cursor-pointer"
          onClick={() => onOpenModal('createRoom')}
        >
          <div className="flex flex-col items-center text-center space-y-2">
            <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
              <Plus size={24} className="text-muted-foreground" />
            </div>
            <h3 className="font-semibold">Create New Room</h3>
            <p className="text-sm text-muted-foreground">
              Start splitting expenses with a new group
            </p>
          </div>
        </Card>
      </motion.div>
    </div>
  );
}