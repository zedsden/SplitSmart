import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Toaster } from "./components/ui/sonner";
import { toast } from "sonner@2.0.3";

// Components
import { LoadingScreen } from "./components/LoadingScreen";
import { OnboardingScreens } from "./components/OnboardingScreens";
import { BottomNavigation } from "./components/BottomNavigation";
import { HomeScreen } from "./components/screens/HomeScreen";
import { RoomsScreen } from "./components/screens/RoomsScreen";
import { RoomDetailScreen } from "./components/screens/RoomDetailScreen";
import { PaymentsScreen } from "./components/screens/PaymentsScreen";
import { RewardsScreen } from "./components/screens/RewardsScreen";
import { AIInsightsScreen } from "./components/screens/AIInsightsScreen";
import { ProfileScreen } from "./components/screens/ProfileScreen";
import { Modals } from "./components/Modals";

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isOnboarding, setIsOnboarding] = useState(true);
  const [onboardingScreen, setOnboardingScreen] = useState(0);
  const [activeTab, setActiveTab] = useState('home');
  const [isDark, setIsDark] = useState(false);
  const [activeModal, setActiveModal] = useState<string | null>(null);
  const [selectedRoom, setSelectedRoom] = useState<string | null>(null);

  // Initialize app and theme
  useEffect(() => {
    const initializeApp = async () => {
      // Simulate loading time for a more realistic experience
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const savedTheme = localStorage.getItem('theme');
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      const shouldBeDark = savedTheme === 'dark' || (!savedTheme && prefersDark);
      
      setIsDark(shouldBeDark);
      document.documentElement.classList.toggle('dark', shouldBeDark);
      
      // Check if user has completed onboarding
      const hasCompletedOnboarding = localStorage.getItem('onboardingCompleted');
      if (hasCompletedOnboarding) {
        setIsOnboarding(false);
      }
      
      setIsLoading(false);
    };

    initializeApp();
  }, []);

  const toggleTheme = () => {
    const newTheme = !isDark;
    setIsDark(newTheme);
    document.documentElement.classList.toggle('dark', newTheme);
    localStorage.setItem('theme', newTheme ? 'dark' : 'light');
    
    toast.success(`Switched to ${newTheme ? 'dark' : 'light'} mode`, {
      duration: 2000,
    });
  };

  const handleNextOnboarding = () => {
    if (onboardingScreen < 2) {
      setOnboardingScreen(onboardingScreen + 1);
    }
  };

  const handleCompleteOnboarding = () => {
    localStorage.setItem('onboardingCompleted', 'true');
    setIsOnboarding(false);
    setActiveTab('home');
    toast.success("Welcome to SplitSmart! 🎉", {
      description: "You're all set to start splitting expenses",
      duration: 3000,
    });
  };

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    setSelectedRoom(null); // Clear room selection when changing tabs
    
    // Simulate haptic feedback
    if (navigator.vibrate) {
      navigator.vibrate(50);
    }
  };

  const handleSelectRoom = (roomId: string) => {
    setSelectedRoom(roomId);
  };

  const handleBackFromRoom = () => {
    setSelectedRoom(null);
  };

  const handleOpenModal = (modal: string) => {
    setActiveModal(modal);
  };

  const handleCloseModal = () => {
    setActiveModal(null);
  };

  const handleModalSuccess = (data?: any) => {
    // Simulate haptic feedback
    if (navigator.vibrate) {
      navigator.vibrate([100, 50, 100]);
    }

    // Handle successful modal actions
    if (activeModal === 'addExpense') {
      toast.success("Expense added successfully! 💰", {
        description: `${data?.title} - ${data?.amount}`,
        duration: 3000,
      });
    } else if (activeModal === 'sendMoney') {
      toast.success("Payment sent! 💸", {
        description: "Your payment has been processed",
        duration: 3000,
      });
    } else if (activeModal === 'requestMoney') {
      toast.success("Money request sent! 📨", {
        description: "Your request has been sent",
        duration: 3000,
      });
    } else if (activeModal === 'createRoom') {
      toast.success("Room created! 🏠", {
        description: `${data?.roomName} is ready for expenses`,
        duration: 3000,
      });
    }
  };

  const renderCurrentScreen = () => {
    // If we're viewing a specific room
    if (selectedRoom) {
      return (
        <RoomDetailScreen
          roomId={selectedRoom}
          onBack={handleBackFromRoom}
          onOpenModal={handleOpenModal}
        />
      );
    }

    // Otherwise render the appropriate tab screen
    switch (activeTab) {
      case 'home':
        return (
          <HomeScreen
            isDark={isDark}
            onToggleTheme={toggleTheme}
            onOpenModal={handleOpenModal}
          />
        );
      case 'rooms':
        return (
          <RoomsScreen
            onSelectRoom={handleSelectRoom}
            onOpenModal={handleOpenModal}
          />
        );
      case 'payments':
        return <PaymentsScreen onOpenModal={handleOpenModal} />;
      case 'rewards':
        return <RewardsScreen onOpenModal={handleOpenModal} />;
      case 'profile':
        return (
          <ProfileScreen
            isDark={isDark}
            onToggleTheme={toggleTheme}
            onOpenModal={handleOpenModal}
          />
        );
      default:
        return (
          <HomeScreen
            isDark={isDark}
            onToggleTheme={toggleTheme}
            onOpenModal={handleOpenModal}
          />
        );
    }
  };

  if (isLoading) {
    return <LoadingScreen />;
  }

  if (isOnboarding) {
    return (
      <div className="h-screen bg-background overflow-hidden">
        <OnboardingScreens
          currentScreen={onboardingScreen}
          onNextScreen={handleNextOnboarding}
          onComplete={handleCompleteOnboarding}
        />
        <Toaster />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Main Content Area */}
      <div className="relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeTab}-${selectedRoom || 'main'}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="min-h-screen"
          >
            {renderCurrentScreen()}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Navigation */}
      {!selectedRoom && (
        <BottomNavigation activeTab={activeTab} onTabChange={handleTabChange} />
      )}

      {/* Modals */}
      <Modals
        activeModal={activeModal}
        onClose={handleCloseModal}
        onSuccess={handleModalSuccess}
      />

      {/* Toast Notifications */}
      <Toaster 
        position="top-center"
        toastOptions={{
          className: 'bg-card text-card-foreground border-border',
        }}
      />

      {/* AI Insights as a separate navigable screen */}
      {activeTab === 'profile' && (
        <div className="fixed bottom-24 right-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setActiveTab('insights')}
            className="w-14 h-14 rounded-full gradient-accent text-white shadow-lg flex items-center justify-center"
          >
            🧠
          </motion.button>
        </div>
      )}

      {/* Hidden AI Insights Screen */}
      {activeTab === 'insights' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="fixed inset-0 bg-background z-50"
        >
          <div className="flex items-center justify-between p-4 pt-12 border-b">
            <button
              onClick={() => setActiveTab('profile')}
              className="text-primary font-medium"
            >
              ← Back
            </button>
            <h1 className="text-lg font-semibold">AI Insights</h1>
            <div className="w-12"></div>
          </div>
          <AIInsightsScreen isDark={isDark} />
        </motion.div>
      )}
    </div>
  );
}