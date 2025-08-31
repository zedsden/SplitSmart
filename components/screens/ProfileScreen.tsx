import { motion } from "motion/react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Badge } from "../ui/badge";
import { Switch } from "../ui/switch";
import { Separator } from "../ui/separator";
import { 
  User, 
  CreditCard, 
  Bell, 
  Shield, 
  HelpCircle, 
  Settings, 
  LogOut, 
  Moon, 
  Sun,
  ChevronRight,
  Edit,
  Camera,
  Star,
  Crown,
  Gift
} from "lucide-react";

interface ProfileScreenProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenModal: (modal: string) => void;
}

const userProfile = {
  name: "Sarah Kim",
  email: "sarah.kim@email.com",
  phone: "+1 (555) 123-4567",
  avatar: "SK",
  memberSince: "January 2023",
  tier: "Gold",
  totalPoints: 2847,
  completedTransactions: 127,
  groupsJoined: 8,
  totalSaved: 1250.50
};

const paymentMethods = [
  { id: 1, type: "Visa", last4: "4532", isDefault: true },
  { id: 2, type: "Mastercard", last4: "8901", isDefault: false },
  { id: 3, type: "Bank Account", last4: "7654", isDefault: false }
];

const settingsItems = [
  {
    category: "Account",
    items: [
      { icon: User, label: "Personal Information", description: "Update your details", action: "editProfile" },
      { icon: CreditCard, label: "Payment Methods", description: "Manage cards and accounts", action: "paymentMethods" },
      { icon: Shield, label: "Security", description: "Password and 2FA settings", action: "security" }
    ]
  },
  {
    category: "Preferences",
    items: [
      { icon: Bell, label: "Notifications", description: "Push, email, and SMS settings", action: "notifications" },
      { icon: Moon, label: "Appearance", description: "Dark mode and themes", action: "appearance", toggle: true }
    ]
  },
  {
    category: "Support",
    items: [
      { icon: HelpCircle, label: "Help & Support", description: "FAQ and contact support", action: "support" },
      { icon: Settings, label: "App Settings", description: "Advanced preferences", action: "appSettings" }
    ]
  }
];

export function ProfileScreen({ isDark, onToggleTheme, onOpenModal }: ProfileScreenProps) {
  const getTierIcon = () => {
    switch (userProfile.tier) {
      case "Gold": return <Crown className="text-yellow-500" size={16} />;
      case "Platinum": return <Star className="text-purple-500" size={16} />;
      default: return <Gift className="text-gray-500" size={16} />;
    }
  };

  return (
    <div className="pb-20">
      {/* Header */}
      <div className="px-4 pt-12 pb-6">
        <h1 className="text-3xl font-bold mb-2">Profile</h1>
        <p className="text-muted-foreground">Manage your account and preferences</p>
      </div>

      {/* Profile Card */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="px-4 mb-6"
      >
        <Card className="gradient-primary text-white p-6 border-0">
          <div className="flex items-start space-x-4 mb-4">
            <div className="relative">
              <Avatar className="w-20 h-20 border-4 border-white/20">
                <AvatarFallback className="text-xl bg-white/20 text-white">
                  {userProfile.avatar}
                </AvatarFallback>
              </Avatar>
              <Button
                size="icon"
                className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 text-white"
                onClick={() => onOpenModal('editPhoto')}
              >
                <Camera size={14} />
              </Button>
            </div>
            
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-1">
                <h2 className="text-xl font-bold">{userProfile.name}</h2>
                <Button
                  variant="ghost"
                  size="icon"
                  className="w-6 h-6 text-white hover:bg-white/20"
                  onClick={() => onOpenModal('editProfile')}
                >
                  <Edit size={14} />
                </Button>
              </div>
              <p className="text-white/80 text-sm mb-2">{userProfile.email}</p>
              <div className="flex items-center space-x-2">
                {getTierIcon()}
                <span className="text-sm font-medium">{userProfile.tier} Member</span>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-lg font-bold">{userProfile.totalPoints.toLocaleString()}</div>
              <div className="text-white/80 text-xs">Points</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold">{userProfile.completedTransactions}</div>
              <div className="text-white/80 text-xs">Transactions</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold">{userProfile.groupsJoined}</div>
              <div className="text-white/80 text-xs">Groups</div>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Quick Stats */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1, duration: 0.6 }}
        className="px-4 mb-6"
      >
        <div className="grid grid-cols-2 gap-3">
          <Card className="p-4 border-0 shadow-sm">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600 mb-1">
                ${userProfile.totalSaved.toFixed(2)}
              </div>
              <div className="text-sm text-muted-foreground">Total Saved</div>
            </div>
          </Card>
          
          <Card className="p-4 border-0 shadow-sm">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary mb-1">
                {paymentMethods.length}
              </div>
              <div className="text-sm text-muted-foreground">Payment Methods</div>
            </div>
          </Card>
        </div>
      </motion.div>

      {/* Settings Sections */}
      <div className="px-4">
        {settingsItems.map((section, sectionIndex) => (
          <motion.div
            key={section.category}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 + sectionIndex * 0.1, duration: 0.6 }}
            className="mb-6"
          >
            <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide mb-3">
              {section.category}
            </h3>
            
            <Card className="border-0 shadow-sm overflow-hidden">
              {section.items.map((item, itemIndex) => {
                const Icon = item.icon;
                return (
                  <div key={item.label}>
                    <div 
                      className="flex items-center justify-between p-4 hover:bg-accent transition-colors cursor-pointer"
                      onClick={() => item.action && onOpenModal(item.action)}
                    >
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                          <Icon size={18} className="text-muted-foreground" />
                        </div>
                        <div>
                          <h4 className="font-medium">{item.label}</h4>
                          <p className="text-sm text-muted-foreground">{item.description}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        {item.toggle && item.label === "Appearance" ? (
                          <div className="flex items-center space-x-2">
                            <Sun size={14} className="text-muted-foreground" />
                            <Switch 
                              checked={isDark} 
                              onCheckedChange={onToggleTheme}
                            />
                            <Moon size={14} className="text-muted-foreground" />
                          </div>
                        ) : (
                          <ChevronRight size={16} className="text-muted-foreground" />
                        )}
                      </div>
                    </div>
                    {itemIndex < section.items.length - 1 && <Separator />}
                  </div>
                );
              })}
            </Card>
          </motion.div>
        ))}

        {/* Logout Button */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mb-6"
        >
          <Button
            variant="outline"
            className="w-full h-12 border-destructive text-destructive hover:bg-destructive hover:text-destructive-foreground"
            onClick={() => onOpenModal('logout')}
          >
            <LogOut size={18} className="mr-2" />
            Sign Out
          </Button>
        </motion.div>

        {/* App Info */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="text-center text-sm text-muted-foreground space-y-1"
        >
          <p>SplitSmart v2.1.0</p>
          <p>Member since {userProfile.memberSince}</p>
          <div className="flex justify-center space-x-4 mt-2">
            <button className="hover:text-primary transition-colors">Privacy Policy</button>
            <span>•</span>
            <button className="hover:text-primary transition-colors">Terms of Service</button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}