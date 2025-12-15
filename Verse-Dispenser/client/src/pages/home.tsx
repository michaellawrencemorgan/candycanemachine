import { useState, useCallback } from "react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import type { BibleVerse, VerseCategory } from "@shared/schema";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Sparkles, ChevronDown, Loader2, Heart, Share2, Calendar, Bell, BellOff, BookHeart, Trash2 } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { useSound } from "@/hooks/use-sound";
import { useDailyVerse } from "@/hooks/use-daily-verse";

const CATEGORIES: { value: VerseCategory | "all"; label: string }[] = [
  { value: "all", label: "All Blessings" },
  { value: "hope", label: "Hope" },
  { value: "love", label: "Love" },
  { value: "faith", label: "Faith" },
  { value: "comfort", label: "Comfort" },
  { value: "joy", label: "Joy" },
  { value: "peace", label: "Peace" },
  { value: "strength", label: "Strength" },
  { value: "guidance", label: "Guidance" },
  { value: "blessing", label: "Blessing" },
  { value: "christmas", label: "Christmas" },
];

function CandyCaneIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M32 4C24.268 4 18 10.268 18 18V48C18 52.418 21.582 56 26 56C30.418 56 34 52.418 34 48V18C34 15.791 35.791 14 38 14C40.209 14 42 15.791 42 18V24"
        stroke="white"
        strokeWidth="8"
        strokeLinecap="round"
      />
      <path
        d="M32 4C24.268 4 18 10.268 18 18V48C18 52.418 21.582 56 26 56C30.418 56 34 52.418 34 48V18C34 15.791 35.791 14 38 14C40.209 14 42 15.791 42 18V24"
        stroke="#DC2626"
        strokeWidth="8"
        strokeLinecap="round"
        strokeDasharray="8 8"
      />
    </svg>
  );
}

function Snowflake({ id, delay, left, size }: { id: number; delay: number; left: number; size: number }) {
  return (
    <div
      className="fixed pointer-events-none text-white/30"
      style={{
        left: `${left}%`,
        top: -20,
        fontSize: size,
        animation: `snowfall 10s linear infinite`,
        animationDelay: `${delay}s`,
      }}
      aria-hidden="true"
      data-testid={`decoration-snowflake-${id}`}
    >
      <Sparkles className="w-4 h-4" />
    </div>
  );
}

function GlowingLights() {
  const lights = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    delay: i * 0.2,
  }));

  return (
    <div className="flex justify-center gap-2 mb-4" aria-hidden="true">
      {lights.map((light) => (
        <div
          key={light.id}
          className="w-3 h-3 rounded-full"
          style={{
            backgroundColor: light.id % 2 === 0 ? "#DC2626" : "#16A34A",
            boxShadow: light.id % 2 === 0 
              ? "0 0 10px 3px rgba(220, 38, 38, 0.6)" 
              : "0 0 10px 3px rgba(22, 163, 74, 0.6)",
            animation: `twinkle 1.5s ease-in-out infinite`,
            animationDelay: `${light.delay}s`,
          }}
          data-testid={`decoration-light-${light.id}`}
        />
      ))}
    </div>
  );
}

function CandyCaneMachine({ onClick, isDispensing }: { onClick: () => void; isDispensing: boolean }) {
  return (
    <div 
      className={`relative cursor-pointer transition-transform duration-200 hover:scale-[1.02] ${isDispensing ? 'animate-machine-shake' : ''}`}
      onClick={onClick}
      role="button"
      tabIndex={0}
      aria-label="Click to receive a Bible verse blessing"
      data-testid="button-dispense-candy"
      onKeyDown={(e) => e.key === 'Enter' && onClick()}
    >
      <div className="relative">
        <div 
          className="w-64 h-64 md:w-80 md:h-80 rounded-t-full mx-auto relative overflow-hidden border-8 border-yellow-600"
          style={{
            background: "linear-gradient(135deg, rgba(255,255,255,0.3) 0%, rgba(255,255,255,0.1) 50%, rgba(255,255,255,0.2) 100%)",
            boxShadow: "inset 0 -20px 40px rgba(0,0,0,0.2), 0 10px 30px rgba(0,0,0,0.3)",
          }}
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="grid grid-cols-3 gap-2 p-4">
              {Array.from({ length: 9 }).map((_, i) => (
                <div 
                  key={i}
                  style={{ transform: `rotate(${(i % 3 - 1) * 15}deg)` }}
                >
                  <CandyCaneIcon className="w-10 h-14 md:w-12 md:h-16" />
                </div>
              ))}
            </div>
          </div>
          
          <div 
            className="absolute top-4 left-4 w-16 h-32 rounded-full opacity-40"
            style={{
              background: "linear-gradient(135deg, white 0%, transparent 100%)",
            }}
          />
        </div>

        <div 
          className="w-72 h-8 md:w-88 md:h-10 mx-auto -mt-1 rounded-md bg-gradient-to-b from-yellow-400 via-yellow-600 to-yellow-700"
          style={{ boxShadow: "0 4px 8px rgba(0,0,0,0.3)" }}
        />

        <div 
          className="w-56 h-32 md:w-72 md:h-40 mx-auto relative rounded-b-xl bg-gradient-to-b from-red-600 to-red-800"
          style={{ boxShadow: "inset 0 -10px 20px rgba(0,0,0,0.2), 0 10px 20px rgba(0,0,0,0.3)" }}
        >
          <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-white/90 dark:bg-white/95 px-4 py-2 rounded-md shadow-lg">
            <span className="font-festive text-red-600 text-lg tracking-wide">BLESSINGS</span>
          </div>

          <div 
            className="absolute bottom-0 left-1/2 -translate-x-1/2 w-16 h-12 md:w-20 md:h-14 rounded-b-lg bg-gradient-to-b from-gray-800 to-black"
            style={{ boxShadow: "inset 0 5px 10px rgba(255,255,255,0.1)" }}
          >
            {isDispensing && (
              <div 
                className="absolute top-0 left-1/2 -translate-x-1/2 animate-candy-fall"
                data-testid="animation-candy-dispense"
              >
                <CandyCaneIcon className="w-10 h-14" />
              </div>
            )}
          </div>
        </div>

        <div 
          className="w-64 h-6 md:w-80 md:h-8 mx-auto rounded-b-lg bg-gradient-to-b from-yellow-400 to-yellow-700"
          style={{ boxShadow: "0 5px 15px rgba(0,0,0,0.4)" }}
        />
      </div>
    </div>
  );
}

function ClickHereSign() {
  return (
    <div className="relative mb-8">
      <div 
        className="bg-red-600 px-8 py-4 md:px-12 md:py-6 rounded-lg animate-sign-pulse relative border-4 border-yellow-400"
        style={{
          boxShadow: "0 0 20px 5px rgba(255, 0, 0, 0.6), 0 0 40px 10px rgba(255, 0, 0, 0.4), inset 0 0 20px rgba(255,255,255,0.2)",
          animation: "sign-pulse 2s ease-in-out infinite, glow-pulse 2s ease-in-out infinite",
        }}
        data-testid="sign-click-here"
      >
        <span 
          className="font-festive text-4xl md:text-6xl text-white tracking-wider drop-shadow-lg"
          style={{ textShadow: "2px 2px 4px rgba(0,0,0,0.5), 0 0 20px rgba(255,255,255,0.5)" }}
        >
          CLICK HERE!
        </span>
        
        <div className="absolute -top-2 -left-2 w-6 h-6">
          <CandyCaneIcon className="w-full h-full transform -rotate-45" />
        </div>
        <div className="absolute -top-2 -right-2 w-6 h-6">
          <CandyCaneIcon className="w-full h-full transform rotate-45" />
        </div>
      </div>
      
      <div className="flex justify-center mt-2">
        <ChevronDown className="w-10 h-10 text-yellow-400 animate-bounce" />
      </div>
    </div>
  );
}

function VerseLoading() {
  return (
    <Card 
      className="mt-8 max-w-2xl mx-auto p-8 md:p-12 bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm border-4 border-yellow-600"
      style={{ boxShadow: "0 10px 40px rgba(0,0,0,0.2)" }}
      data-testid="card-verse-loading"
    >
      <div className="flex flex-col items-center justify-center gap-4">
        <Loader2 className="w-10 h-10 text-red-600 animate-spin" />
        <p className="font-display text-lg text-gray-600 dark:text-gray-300">
          Your blessing is on the way...
        </p>
      </div>
    </Card>
  );
}

interface VerseDisplayProps {
  verse: BibleVerse | null;
  verseKey: number;
  isLoading: boolean;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onShare: () => void;
}

function VerseDisplay({ verse, verseKey, isLoading, isFavorite, onToggleFavorite, onShare }: VerseDisplayProps) {
  if (isLoading) {
    return <VerseLoading />;
  }
  
  if (!verse) return null;

  return (
    <Card 
      key={verseKey}
      className="mt-8 max-w-2xl mx-auto p-8 md:p-12 bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm animate-verse-fade-in border-4 border-yellow-600"
      style={{ boxShadow: "0 10px 40px rgba(0,0,0,0.2)" }}
      data-testid="card-verse-display"
    >
      <div className="flex justify-center mb-6">
        <div className="flex items-center gap-2">
          <CandyCaneIcon className="w-8 h-10" />
          <Sparkles className="w-5 h-5 text-yellow-500" />
          <CandyCaneIcon className="w-8 h-10 transform scale-x-[-1]" />
        </div>
      </div>

      <blockquote 
        className="font-verse text-xl md:text-2xl text-gray-800 dark:text-gray-100 text-center leading-relaxed italic mb-6"
        data-testid="text-verse-content"
      >
        "{verse.text}"
      </blockquote>

      <div className="flex items-center justify-center gap-4 mb-4">
        <div className="h-px w-16 bg-gradient-to-r from-transparent to-yellow-600" />
        <Sparkles className="w-4 h-4 text-yellow-500" />
        <div className="h-px w-16 bg-gradient-to-l from-transparent to-yellow-600" />
      </div>

      <p 
        className="font-display text-lg md:text-xl text-red-600 dark:text-red-400 text-center font-semibold"
        data-testid="text-verse-reference"
      >
        {verse.reference}
      </p>
      
      <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-2">
        New King James Version
      </p>

      <div className="flex justify-center gap-3 mt-6">
        <Button
          size="icon"
          variant="outline"
          onClick={onToggleFavorite}
          className={isFavorite ? "text-red-500 border-red-500" : ""}
          data-testid="button-favorite"
          aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
        >
          <Heart className={`w-5 h-5 ${isFavorite ? "fill-current" : ""}`} />
        </Button>
        <Button
          size="icon"
          variant="outline"
          onClick={onShare}
          data-testid="button-share"
          aria-label="Share this verse"
        >
          <Share2 className="w-5 h-5" />
        </Button>
      </div>
    </Card>
  );
}

function useFavorites() {
  const [favoriteIds, setFavoriteIds] = useState<number[]>(() => {
    try {
      const saved = localStorage.getItem("candy-cane-favorites");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const toggleFavorite = useCallback((verseId: number) => {
    setFavoriteIds(prev => {
      const updated = prev.includes(verseId)
        ? prev.filter(id => id !== verseId)
        : [...prev, verseId];
      localStorage.setItem("candy-cane-favorites", JSON.stringify(updated));
      return updated;
    });
  }, []);

  const removeFavorite = useCallback((verseId: number) => {
    setFavoriteIds(prev => {
      const updated = prev.filter(id => id !== verseId);
      localStorage.setItem("candy-cane-favorites", JSON.stringify(updated));
      return updated;
    });
  }, []);

  const isFavorite = useCallback((verseId: number) => favoriteIds.includes(verseId), [favoriteIds]);

  return { favoriteIds, toggleFavorite, removeFavorite, isFavorite };
}

function FavoritesDialog({ favoriteIds, onRemove }: { favoriteIds: number[]; onRemove: (id: number) => void }) {
  const { data: allVerses } = useQuery<{ verses: BibleVerse[] }>({
    queryKey: ["/api/verses"],
    enabled: favoriteIds.length > 0,
  });

  const favoriteVerses = allVerses?.verses.filter(v => favoriteIds.includes(v.id)) || [];

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          className="bg-white/10 text-white border-white/30 gap-2"
          data-testid="button-view-favorites"
        >
          <BookHeart className="w-4 h-4" />
          My Favorites ({favoriteIds.length})
        </Button>
      </DialogTrigger>
      <DialogContent className="bg-white dark:bg-gray-900 max-w-lg max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-center font-festive text-2xl text-red-600">
            Saved Blessings
          </DialogTitle>
        </DialogHeader>
        <div className="p-4">
          {favoriteIds.length === 0 ? (
            <p className="text-center text-gray-500 dark:text-gray-400 py-8">
              No favorites saved yet. Click the heart icon on a verse to save it!
            </p>
          ) : favoriteVerses.length === 0 ? (
            <div className="flex justify-center py-8">
              <Loader2 className="w-8 h-8 animate-spin text-red-600" />
            </div>
          ) : (
            <div className="space-y-4">
              {favoriteVerses.map((verse) => (
                <div 
                  key={verse.id} 
                  className="p-4 border rounded-lg bg-gray-50 dark:bg-gray-800"
                  data-testid={`favorite-verse-${verse.id}`}
                >
                  <blockquote className="font-verse text-sm text-gray-800 dark:text-gray-100 italic mb-2">
                    "{verse.text}"
                  </blockquote>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-sm text-red-600 dark:text-red-400 font-semibold">
                      {verse.reference}
                    </span>
                    <Button
                      size="icon"
                      variant="ghost"
                      onClick={() => onRemove(verse.id)}
                      className="text-gray-400 hover:text-red-500"
                      data-testid={`button-remove-favorite-${verse.id}`}
                      aria-label="Remove from favorites"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default function Home() {
  const [currentVerse, setCurrentVerse] = useState<BibleVerse | null>(null);
  const [verseKey, setVerseKey] = useState(0);
  const [isDispensing, setIsDispensing] = useState(false);
  const [isLoadingVerse, setIsLoadingVerse] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<VerseCategory | "all">("all");
  const { toast } = useToast();
  const { playDispenseSound, playChimeSound } = useSound();
  const { favoriteIds, toggleFavorite, removeFavorite, isFavorite } = useFavorites();
  const { 
    dailyVerse, 
    notificationsEnabled, 
    requestNotificationPermission, 
    showDailyNotification 
  } = useDailyVerse();

  const getVerseMutation = useMutation({
    mutationFn: async (category: VerseCategory | "all") => {
      const url = category === "all" 
        ? "/api/verse/random" 
        : `/api/verse/random?category=${category}`;
      const response = await apiRequest("GET", url);
      return response.json();
    },
    onSuccess: (data) => {
      setTimeout(() => {
        setCurrentVerse(data.verse);
        setVerseKey((prev) => prev + 1);
        setIsDispensing(false);
        setIsLoadingVerse(false);
        playChimeSound();
      }, 800);
    },
    onError: () => {
      setIsDispensing(false);
      setIsLoadingVerse(false);
      toast({
        title: "Oops!",
        description: "Could not get a verse. Please try again!",
        variant: "destructive",
      });
    },
  });

  const handleDispense = useCallback(() => {
    if (isDispensing) return;
    setIsDispensing(true);
    setIsLoadingVerse(true);
    playDispenseSound();
    getVerseMutation.mutate(selectedCategory);
  }, [isDispensing, getVerseMutation, playDispenseSound, selectedCategory]);

  const handleShare = useCallback(async () => {
    if (!currentVerse) return;
    
    const shareText = `"${currentVerse.text}" - ${currentVerse.reference} (NKJV)`;
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: "A Blessing for You",
          text: shareText,
          url: window.location.href,
        });
        toast({
          title: "Shared!",
          description: "Blessing sent successfully!",
        });
      } catch (err) {
        if ((err as Error).name !== "AbortError") {
          await navigator.clipboard.writeText(shareText);
          toast({
            title: "Copied!",
            description: "Verse copied to clipboard!",
          });
        }
      }
    } else {
      await navigator.clipboard.writeText(shareText);
      toast({
        title: "Copied!",
        description: "Verse copied to clipboard!",
      });
    }
  }, [currentVerse, toast]);

  const handleToggleFavorite = useCallback(() => {
    if (!currentVerse) return;
    toggleFavorite(currentVerse.id);
    toast({
      title: isFavorite(currentVerse.id) ? "Removed from favorites" : "Added to favorites!",
      description: isFavorite(currentVerse.id) ? "Verse removed" : "You can find your saved verses anytime!",
    });
  }, [currentVerse, toggleFavorite, isFavorite, toast]);

  const handleToggleNotifications = useCallback(async () => {
    if (notificationsEnabled) {
      toast({
        title: "Notifications disabled",
        description: "You can re-enable notifications anytime.",
      });
    } else {
      const granted = await requestNotificationPermission();
      if (granted) {
        toast({
          title: "Notifications enabled!",
          description: "You'll receive daily verse reminders.",
        });
        if (dailyVerse) {
          showDailyNotification(dailyVerse);
        }
      } else {
        toast({
          title: "Notifications blocked",
          description: "Please enable notifications in your browser settings.",
          variant: "destructive",
        });
      }
    }
  }, [notificationsEnabled, requestNotificationPermission, toast, dailyVerse, showDailyNotification]);

  const snowflakes = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    delay: Math.random() * 10,
    left: Math.random() * 100,
    size: Math.random() * 8 + 8,
  }));

  return (
    <div 
      className="min-h-screen relative overflow-hidden bg-gradient-to-br from-green-900 via-green-950 to-black"
      data-testid="page-home"
    >
      {snowflakes.map((flake) => (
        <Snowflake key={flake.id} {...flake} />
      ))}

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 py-8">
        <div className="text-center mb-8">
          <GlowingLights />
          <h1 
            className="font-festive text-5xl md:text-7xl lg:text-8xl tracking-wider text-yellow-400"
            style={{
              textShadow: "3px 3px 0 #DC2626, 6px 6px 0 rgba(0,0,0,0.3), 0 0 30px rgba(255,215,0,0.5)",
            }}
            data-testid="text-merry-christmas"
          >
            MERRY CHRISTMAS!
          </h1>
          <p 
            className="font-display text-white/80 text-lg md:text-xl mt-4"
            data-testid="text-subtitle"
          >
            Receive a blessing with every candy cane
          </p>
        </div>

        {/* Category Selector */}
        <div className="flex flex-wrap justify-center gap-2 mb-6" data-testid="category-selector">
          {CATEGORIES.map((cat) => (
            <Button
              key={cat.value}
              variant={selectedCategory === cat.value ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(cat.value)}
              className={`
                ${selectedCategory === cat.value 
                  ? "bg-red-600 text-white border-yellow-400" 
                  : "bg-white/10 text-white border-white/30"}
              `}
              data-testid={`button-category-${cat.value}`}
            >
              {cat.label}
            </Button>
          ))}
        </div>

        <ClickHereSign />

        <CandyCaneMachine onClick={handleDispense} isDispensing={isDispensing} />

        <VerseDisplay 
          verse={currentVerse} 
          verseKey={verseKey} 
          isLoading={isLoadingVerse && !currentVerse}
          isFavorite={currentVerse ? isFavorite(currentVerse.id) : false}
          onToggleFavorite={handleToggleFavorite}
          onShare={handleShare}
        />

        {/* Action Buttons */}
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {/* Favorites Dialog */}
          <FavoritesDialog favoriteIds={favoriteIds} onRemove={removeFavorite} />

          {/* Daily Verse Dialog */}
          <Dialog>
            <DialogTrigger asChild>
              <Button
                variant="outline"
                className="bg-white/10 text-white border-white/30 gap-2"
                data-testid="button-daily-verse"
              >
                <Calendar className="w-4 h-4" />
                Today's Daily Verse
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-white dark:bg-gray-900 max-w-lg">
              <DialogHeader>
                <DialogTitle className="text-center font-festive text-2xl text-red-600">
                  Daily Blessing
                </DialogTitle>
              </DialogHeader>
              <div className="p-4">
                {dailyVerse ? (
                  <div className="space-y-4">
                    <blockquote 
                      className="font-verse text-lg text-gray-800 dark:text-gray-100 text-center leading-relaxed italic"
                      data-testid="text-daily-verse"
                    >
                      "{dailyVerse.text}"
                    </blockquote>
                    <p className="font-display text-red-600 dark:text-red-400 text-center font-semibold">
                      {dailyVerse.reference}
                    </p>
                    <div className="flex justify-center gap-3 pt-4">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleToggleNotifications}
                        className="gap-2"
                        data-testid="button-toggle-notifications"
                      >
                        {notificationsEnabled ? (
                          <>
                            <BellOff className="w-4 h-4" />
                            Disable Reminders
                          </>
                        ) : (
                          <>
                            <Bell className="w-4 h-4" />
                            Enable Reminders
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="flex justify-center py-8">
                    <Loader2 className="w-8 h-8 animate-spin text-red-600" />
                  </div>
                )}
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <footer className="mt-8 text-center text-white/60 text-sm pb-6" data-testid="footer">
          <p>Bible verses from the New King James Version</p>
          <p className="mt-1 flex items-center justify-center gap-2 flex-wrap">
            <Sparkles className="w-3 h-3" aria-hidden="true" />
            Click the machine as many times as you like!
            <Sparkles className="w-3 h-3" aria-hidden="true" />
          </p>
        </footer>
      </div>
    </div>
  );
}
