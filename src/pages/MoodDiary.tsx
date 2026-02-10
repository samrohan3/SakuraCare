import Navbar from "../components/Navbar";
import { motion } from "framer-motion";
import { Brain, PenLine, TrendingUp, Calendar } from "lucide-react";
import { useState } from "react";
import { analyzeMoodEntry } from "../lib/openrouter";
import { useToast } from "../hooks/use-toast";

const moodOptions = [
  { emoji: "😊", label: "Happy", color: "bg-coral" },
  { emoji: "🙂", label: "Calm", color: "bg-mint" },
  { emoji: "😐", label: "Neutral", color: "bg-sky" },
  { emoji: "😟", label: "Stressed", color: "bg-lavender" },
  { emoji: "😞", label: "Sad", color: "bg-primary" },
];

const weekMoods = [
  { day: "Mon", emoji: "😊", score: 85 },
  { day: "Tue", emoji: "🙂", score: 70 },
  { day: "Wed", emoji: "😐", score: 55 },
  { day: "Thu", emoji: "😟", score: 35 },
  { day: "Fri", emoji: "😊", score: 80 },
  { day: "Sat", emoji: "😊", score: 90 },
  { day: "Sun", emoji: "🙂", score: 75 },
];

const MoodDiary = () => {
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [journalEntry, setJournalEntry] = useState("");
  const [aiAnalysis, setAiAnalysis] = useState<string>("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const { toast } = useToast();

  const handleSaveEntry = async () => {
    if (!journalEntry.trim()) {
      toast({
        title: "Please write something",
        description: "Add a journal entry to get AI insights.",
        variant: "destructive",
      });
      return;
    }

    setIsAnalyzing(true);
    try {
      const analysis = await analyzeMoodEntry(journalEntry);
      setAiAnalysis(analysis);
      toast({
        title: "Entry saved!",
        description: "Your mood has been analyzed with AI insights.",
      });
    } catch (error) {
      toast({
        title: "Analysis failed",
        description: "Could not analyze your entry. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20 pb-12 px-4">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="font-display text-2xl md:text-3xl font-bold text-foreground flex items-center gap-3">
              <Brain className="text-primary" /> Mood Diary
            </h1>
            <p className="text-muted-foreground text-sm mt-1">
              Track your emotions & get AI-powered wellness insights
            </p>
          </motion.div>

          {/* Today's mood picker */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-card rounded-2xl p-6 shadow-card border border-border mb-8"
          >
            <h2 className="font-display text-lg font-semibold text-foreground mb-4">
              How are you feeling today?
            </h2>
            <div className="flex gap-3 flex-wrap mb-6">
              {moodOptions.map((mood) => (
                <motion.button
                  key={mood.label}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedMood(mood.label)}
                  className={`flex flex-col items-center gap-1.5 p-4 rounded-2xl border-2 transition-all ${
                    selectedMood === mood.label
                      ? "border-primary bg-primary/10 shadow-soft"
                      : "border-border bg-secondary/30 hover:border-primary/30"
                  }`}
                >
                  <span className="text-3xl">{mood.emoji}</span>
                  <span className="text-xs font-medium text-foreground">{mood.label}</span>
                </motion.button>
              ))}
            </div>

            {/* Journal entry */}
            <div className="relative">
              <PenLine
                size={16}
                className="absolute top-3 left-3 text-muted-foreground"
              />
              <textarea
                value={journalEntry}
                onChange={(e) => setJournalEntry(e.target.value)}
                placeholder="Write about your day, feelings, or thoughts..."
                className="w-full min-h-[120px] bg-secondary/30 border border-border rounded-xl p-3 pl-10 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
              />
            </div>

            <button
              onClick={handleSaveEntry}
              disabled={isAnalyzing}
              className="mt-4 px-6 py-2.5 rounded-full gradient-hero text-primary-foreground font-medium text-sm shadow-soft hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isAnalyzing ? "Analyzing..." : "Save Entry ✨"}
            </button>
          </motion.div>

          {/* Mood trend chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-card rounded-2xl p-6 shadow-card border border-border mb-8"
          >
            <h2 className="font-display text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <TrendingUp size={18} className="text-primary" />
              This Week's Mood Trend
            </h2>
            <div className="flex items-end gap-3 h-48">
              {weekMoods.map((m, i) => (
                <motion.div
                  key={m.day}
                  initial={{ height: 0 }}
                  animate={{ height: `${m.score}%` }}
                  transition={{ delay: 0.3 + i * 0.08, duration: 0.5 }}
                  className="flex-1 flex flex-col items-center justify-end"
                >
                  <span className="text-lg mb-1">{m.emoji}</span>
                  <div
                    className="w-full rounded-t-xl gradient-accent opacity-80"
                    style={{ height: `${m.score}%` }}
                  />
                  <span className="text-xs text-muted-foreground mt-2 font-medium">
                    {m.day}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Mood Calendar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-card rounded-2xl p-6 shadow-card border border-border mb-8"
          >
            <h2 className="font-display text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <Calendar size={18} className="text-primary" />
              February Mood Calendar
            </h2>
            <div className="grid grid-cols-7 gap-2 text-center">
              {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
                <div key={i} className="text-xs text-muted-foreground font-medium py-1">
                  {d}
                </div>
              ))}
              {/* Feb 2026 starts on Sunday */}
              {Array.from({ length: 28 }, (_, i) => {
                const emojis = ["😊", "🙂", "😐", "😟", "😞"];
                const past = i < 9;
                return (
                  <div
                    key={i}
                    className={`aspect-square rounded-xl flex items-center justify-center text-sm ${
                      past
                        ? "bg-secondary/50"
                        : i === 9
                        ? "bg-primary/10 ring-2 ring-primary"
                        : "bg-secondary/20"
                    }`}
                  >
                    {past ? (
                      <span className="text-base">{emojis[i % emojis.length]}</span>
                    ) : (
                      <span className="text-muted-foreground text-xs">{i + 1}</span>
                    )}
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* AI Suggestions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-card rounded-2xl p-6 shadow-card border border-border"
          >
            <h2 className="font-display text-lg font-semibold text-foreground mb-4">
              🧠 AI Wellness Insights
            </h2>
            {aiAnalysis ? (
              <div className="p-4 rounded-xl bg-secondary/50 text-sm text-foreground whitespace-pre-wrap">
                {aiAnalysis}
              </div>
            ) : (
              <div className="space-y-3">
                <div className="p-3 rounded-xl bg-secondary/50 text-sm text-muted-foreground">
                  Write a journal entry and save it to get personalized AI wellness insights.
                </div>
                <div className="p-3 rounded-xl bg-secondary/50 text-sm text-muted-foreground">
                  Your AI analysis will appear here based on your mood and thoughts.
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </main>
    </div>
  );
};

export default MoodDiary;
