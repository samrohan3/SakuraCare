import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import AIIcon from "../components/AIIcon";
import FeatureCard from "../components/FeatureCard";
import VaricoseVeinsDetection from "../components/VaricoseVeinsDetection";
import heroBg from "@/assets/hero-bg.jpg";
import {
  Heart,
  Activity,
  Brain,
  Baby,
  Flower2,
  Shield,
  Sparkles,
  TrendingUp,
  ArrowRight,
} from "lucide-react";

const features = [
  {
    icon: Activity,
    title: "Health Monitoring",
    description:
      "Track sugar levels, heart rate, and stress with smart device integration. AI detects abnormal patterns early.",
    color: "bg-primary",
  },
  {
    icon: Brain,
    title: "Mental Wellness",
    description:
      "AI-powered emotion analysis through daily journaling. Track your mood trends and get personalized wellness tips.",
    color: "gradient-calm",
  },
  {
    icon: Flower2,
    title: "Cycle Intelligence",
    description:
      "Predict and track your menstrual cycle with precision. Get reminders, insights, and personalized care advice.",
    color: "gradient-accent",
  },
  {
    icon: Baby,
    title: "Pregnancy Care",
    description:
      "Week-by-week guidance, doctor scheduling, nutrition plans, and post-delivery recovery support.",
    color: "gradient-warm",
  },
  {
    icon: TrendingUp,
    title: "Menopause Support",
    description:
      "AI predicts menopause transition using long-term data. Symptom alerts, specialist recommendations, and care plans.",
    color: "bg-lavender",
  },
  {
    icon: Shield,
    title: "Privacy First",
    description:
      "End-to-end encrypted health data. Biometric login, consent-based access, and zero unauthorized sharing.",
    color: "bg-mint",
  },
];

const lifeStages = [
  { emoji: "🌱", label: "Teen", desc: "Menstrual health tracking" },
  { emoji: "🌸", label: "Young Adult", desc: "Wellness & mental health" },
  { emoji: "🤰", label: "Motherhood", desc: "Pregnancy & postpartum" },
  { emoji: "🌷", label: "Menopause", desc: "Transition & high care" },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4">
        {/* Background image with overlay */}
        <div className="absolute inset-0">
          <img
            src={heroBg}
            alt=""
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />
        </div>

        <div className="relative z-10 text-center max-w-4xl mx-auto pt-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="flex justify-center mb-8"
          >
            <AIIcon size={90} />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="font-display text-5xl md:text-7xl font-bold mb-6"
          >
            <span className="text-foreground">Your </span>
            <span className="text-gradient">AI Health</span>
            <br />
            <span className="text-foreground">Companion</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 font-body"
          >
            From your first cycle to menopause — personalized AI predictions,
            health monitoring, and wellness care for every stage of your life.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              to="/dashboard"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full gradient-hero text-primary-foreground font-medium shadow-glow hover:opacity-90 transition-opacity"
            >
              <Sparkles size={18} />
              Get Started
              <ArrowRight size={16} />
            </Link>
            <a
              href="#features"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-secondary text-secondary-foreground font-medium hover:bg-secondary/80 transition-colors"
            >
              Explore Features
            </a>
          </motion.div>

          {/* Life stages timeline */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.6 }}
            className="mt-20 flex flex-wrap justify-center gap-4 md:gap-8"
          >
            {lifeStages.map((stage, i) => (
              <motion.div
                key={stage.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 + i * 0.1, duration: 0.5 }}
                className="text-center"
              >
                <div className="text-3xl mb-2">{stage.emoji}</div>
                <div className="font-medium text-foreground text-sm">{stage.label}</div>
                <div className="text-xs text-muted-foreground max-w-24">{stage.desc}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 px-4">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Powered by <span className="text-gradient">Advanced AI</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Experience healthcare reimagined with cutting-edge artificial intelligence
              designed specifically for women's health needs.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <FeatureCard key={feature.title} {...feature} delay={i * 0.1} />
            ))}
          </div>
        </div>
      </section>

      {/* AI Tools Demo */}
      <section className="py-24 px-4 bg-secondary/20">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-8"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Try Our <span className="text-gradient">AI Health Scanner</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Experience the power of AI-driven health analysis with our varicose veins detection tool.
            </p>
          </motion.div>
          <VaricoseVeinsDetection />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4">
        <div className="container mx-auto max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="gradient-hero rounded-3xl p-12 shadow-glow"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              Start Your Health Journey
            </h2>
            <p className="text-primary-foreground/80 mb-8 max-w-lg mx-auto">
              One app for all life stages. Early detection, mental wellness,
              pregnancy support, and menopause care — all powered by AI.
            </p>
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-card text-foreground font-medium hover:bg-card/90 transition-colors shadow-card"
            >
              <Heart size={18} className="text-primary" />
              Open Dashboard
              <ArrowRight size={16} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-border">
        <div className="container mx-auto text-center text-sm text-muted-foreground">
          <p>🌸 SakuraCare — AI-Powered Women's Healthcare</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
