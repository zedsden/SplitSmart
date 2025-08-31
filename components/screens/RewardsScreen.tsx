import { motion } from "motion/react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { Badge } from "../ui/badge";
import { Progress } from "../ui/progress";
import { Gift, Trophy, Star, Crown, Zap, Target, TrendingUp } from "lucide-react";

interface RewardsScreenProps {
  onOpenModal: (modal: string) => void;
}

const userStats = {
  totalPoints: 2847,
  availablePoints: 1250,
  redeemedPoints: 1597,
  currentTier: "Gold",
  nextTier: "Platinum",
  pointsToNextTier: 653,
  rank: 3,
  totalUsers: 127
};

const leaderboard = [
  { id: 1, name: "Alex Brown", avatar: "AB", points: 3420, rank: 1, isUser: false },
  { id: 2, name: "Maria Kim", avatar: "MK", points: 3156, rank: 2, isUser: false },
  { id: 3, name: "Sarah Kim", avatar: "SK", points: 2847, rank: 3, isUser: true },
  { id: 4, name: "David Lee", avatar: "DL", points: 2634, rank: 4, isUser: false },
  { id: 5, name: "Rachel Wang", avatar: "RW", points: 2401, rank: 5, isUser: false },
  { id: 6, name: "John Smith", avatar: "JS", points: 2298, rank: 6, isUser: false }
];

const recentRewards = [
  {
    id: 1,
    title: "Payment Master",
    description: "Made 10 payments this month",
    points: 50,
    date: "Today",
    icon: Zap,
    color: "gradient-primary"
  },
  {
    id: 2,
    title: "Group Leader",
    description: "Created 3 new expense groups",
    points: 75,
    date: "2 days ago",
    icon: Trophy,
    color: "gradient-secondary"
  },
  {
    id: 3,
    title: "Quick Settler",
    description: "Settled all debts within 24 hours",
    points: 100,
    date: "1 week ago",
    icon: Target,
    color: "gradient-accent"
  }
];

const availableRewards = [
  {
    id: 1,
    title: "$5 Amazon Gift Card",
    cost: 500,
    image: "💳",
    category: "Gift Cards"
  },
  {
    id: 2,
    title: "$10 Starbucks Card",
    cost: 800,
    image: "☕",
    category: "Food & Drink"
  },
  {
    id: 3,
    title: "Premium Month Free",
    cost: 1000,
    image: "⭐",
    category: "SplitSmart"
  },
  {
    id: 4,
    title: "$25 Uber Credit",
    cost: 1500,
    image: "🚗",
    category: "Transportation"
  }
];

export function RewardsScreen({ onOpenModal }: RewardsScreenProps) {
  const progressToNextTier = ((userStats.totalPoints % 1000) / 1000) * 100;

  const getTierIcon = (tier: string) => {
    switch (tier) {
      case "Gold": return <Crown className="text-yellow-500" size={20} />;
      case "Platinum": return <Star className="text-purple-500" size={20} />;
      default: return <Trophy className="text-gray-500" size={20} />;
    }
  };

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1: return "🥇";
      case 2: return "🥈"; 
      case 3: return "🥉";
      default: return `#${rank}`;
    }
  };

  return (
    <div className="pb-20 px-4">
      {/* Header */}
      <div className="pt-12 pb-6">
        <h1 className="text-3xl font-bold mb-2">Rewards</h1>
        <p className="text-muted-foreground">Earn points and redeem exciting rewards</p>
      </div>

      {/* Points Balance Card */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <Card className="gradient-primary text-white p-6 mb-6 border-0">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-white/80 text-sm">Available Points</p>
              <h2 className="text-3xl font-bold">{userStats.availablePoints.toLocaleString()}</h2>
            </div>
            <div className="text-right">
              <div className="flex items-center space-x-2 mb-1">
                {getTierIcon(userStats.currentTier)}
                <span className="font-semibold">{userStats.currentTier}</span>
              </div>
              <p className="text-white/80 text-sm">Current Tier</p>
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Progress to {userStats.nextTier}</span>
              <span>{userStats.pointsToNextTier} points to go</span>
            </div>
            <Progress 
              value={progressToNextTier} 
              className="h-2 bg-white/20"
            />
          </div>
        </Card>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.6 }}
        >
          <Card className="p-4 text-center border-0 shadow-sm">
            <div className="text-2xl font-bold text-primary mb-1">
              {userStats.totalPoints.toLocaleString()}
            </div>
            <div className="text-xs text-muted-foreground">Total Earned</div>
          </Card>
        </motion.div>
        
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <Card className="p-4 text-center border-0 shadow-sm">
            <div className="text-2xl font-bold text-primary mb-1">
              {getRankIcon(userStats.rank)}
            </div>
            <div className="text-xs text-muted-foreground">Your Rank</div>
          </Card>
        </motion.div>
        
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <Card className="p-4 text-center border-0 shadow-sm">
            <div className="text-2xl font-bold text-primary mb-1">
              {userStats.redeemedPoints.toLocaleString()}
            </div>
            <div className="text-xs text-muted-foreground">Redeemed</div>
          </Card>
        </motion.div>
      </div>

      {/* Leaderboard */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className="mb-6"
      >
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold flex items-center">
            <Trophy size={16} className="mr-2" />
            Leaderboard
          </h3>
          <Button variant="ghost" size="sm" className="text-primary">View All</Button>
        </div>

        <Card className="p-0 border-0 shadow-sm overflow-hidden">
          {leaderboard.slice(0, 6).map((user, index) => (
            <motion.div
              key={user.id}
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className={`p-4 border-b last:border-b-0 ${user.isUser ? 'bg-primary/5' : ''}`}
            >
              <div className="flex items-center space-x-3">
                <div className="text-lg w-8 text-center">
                  {getRankIcon(user.rank)}
                </div>
                <Avatar className="w-10 h-10">
                  <AvatarFallback>{user.avatar}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-center space-x-2">
                    <h4 className="font-semibold">{user.name}</h4>
                    {user.isUser && <Badge variant="secondary" className="text-xs">You</Badge>}
                  </div>
                  <p className="text-sm text-muted-foreground">{user.points.toLocaleString()} points</p>
                </div>
                {user.rank <= 3 && (
                  <div className="text-right">
                    <TrendingUp className="text-green-500" size={16} />
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </Card>
      </motion.div>

      {/* Recent Rewards */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        className="mb-6"
      >
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold">Recent Rewards</h3>
          <Button variant="ghost" size="sm" className="text-primary">View All</Button>
        </div>

        <div className="space-y-3">
          {recentRewards.map((reward, index) => {
            const Icon = reward.icon;
            return (
              <motion.div
                key={reward.id}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
              >
                <Card className="p-4 border-0 shadow-sm">
                  <div className="flex items-center space-x-3">
                    <div className={`w-12 h-12 rounded-xl ${reward.color} flex items-center justify-center text-white`}>
                      <Icon size={20} />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold">{reward.title}</h4>
                      <p className="text-sm text-muted-foreground">{reward.description}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-primary">+{reward.points}</div>
                      <div className="text-xs text-muted-foreground">{reward.date}</div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Available Rewards */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.6 }}
      >
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold flex items-center">
            <Gift size={16} className="mr-2" />
            Redeem Points
          </h3>
        </div>

        <div className="grid grid-cols-1 gap-3">
          {availableRewards.map((reward, index) => (
            <motion.div
              key={reward.id}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
            >
              <Card className="p-4 border-0 shadow-sm">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="text-3xl">{reward.image}</div>
                    <div>
                      <h4 className="font-semibold">{reward.title}</h4>
                      <p className="text-sm text-muted-foreground">{reward.category}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-primary mb-1">
                      {reward.cost.toLocaleString()} pts
                    </div>
                    <Button 
                      size="sm"
                      disabled={userStats.availablePoints < reward.cost}
                      className={userStats.availablePoints >= reward.cost ? "gradient-primary text-white" : ""}
                      onClick={() => onOpenModal('redeemReward')}
                    >
                      {userStats.availablePoints >= reward.cost ? "Redeem" : "Not enough"}
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}