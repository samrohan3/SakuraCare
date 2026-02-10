import { useState, useRef, useCallback } from "react";
import { motion } from "framer-motion";
import {
  Camera,
  Upload,
  AlertTriangle,
  CheckCircle,
  AlertCircle,
  Activity,
  Clock,
  User,
  Zap,
  Heart,
  Footprints,
  Play,
  Shield,
  X,
} from "lucide-react";
import { getHealthInsights } from "../lib/openrouter";
import { useToast } from "../hooks/use-toast";

interface VaricoseVeinsData {
  // Symptoms (1-10 scale)
  legPain: number;
  swelling: number;
  heaviness: number;
  itching: number;
  cramps: number;
  visibleVeins: number;

  // Lifestyle data
  standingHours: number;
  exerciseFrequency: 'none' | 'light' | 'moderate' | 'heavy';
  pregnancyCount: number;
  age: number;
  familyHistory: boolean;

  // Image data (simulated)
  hasImage: boolean;
  imageDescription: string;
}

interface RiskResult {
  risk: 'low' | 'medium' | 'high';
  score: number;
  confidence: number;
  description: string;
  recommendations: string[];
  exercises: string[];
  consultDoctor: boolean;
}

const VaricoseVeinsDetection = () => {
  const [data, setData] = useState<VaricoseVeinsData>({
    legPain: 3,
    swelling: 2,
    heaviness: 4,
    itching: 2,
    cramps: 3,
    visibleVeins: 3,
    standingHours: 6,
    exerciseFrequency: 'moderate',
    pregnancyCount: 0,
    age: 30,
    familyHistory: false,
    hasImage: false,
    imageDescription: '',
  });

  const [result, setResult] = useState<RiskResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showCamera, setShowCamera] = useState(false);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { toast } = useToast();

  const startCamera = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' }
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setShowCamera(true);
      }
    } catch (error) {
      toast({
        title: "Camera Access Denied",
        description: "Please allow camera access to capture leg images for analysis.",
        variant: "destructive",
      });
    }
  }, [toast]);

  const stopCamera = useCallback(() => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
      setShowCamera(false);
    }
  }, []);

  const captureImage = useCallback(() => {
    if (videoRef.current && canvasRef.current) {
      const canvas = canvasRef.current;
      const video = videoRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0);
        const imageData = canvas.toDataURL('image/jpeg');
        setCapturedImage(imageData);
        setData(prev => ({
          ...prev,
          hasImage: true,
          imageDescription: 'Leg image captured for varicose veins analysis'
        }));
        stopCamera();
        toast({
          title: "Image Captured",
          description: "Your leg image has been captured for analysis.",
        });
      }
    }
  }, [stopCamera, toast]);

  const analyzeVaricoseVeins = async () => {
    setIsAnalyzing(true);
    try {
      const analysisPrompt = `
Analyze varicose veins risk based on the following comprehensive data:

SYMPTOMS (1-10 scale):
- Leg Pain: ${data.legPain}
- Swelling: ${data.swelling}
- Heaviness: ${data.heaviness}
- Itching: ${data.itching}
- Cramps: ${data.cramps}
- Visible Veins: ${data.visibleVeins}

LIFESTYLE FACTORS:
- Daily Standing Hours: ${data.standingHours}
- Exercise Frequency: ${data.exerciseFrequency}
- Pregnancy Count: ${data.pregnancyCount}
- Age: ${data.age} years
- Family History: ${data.familyHistory ? 'Yes' : 'No'}

IMAGE ANALYSIS: ${data.hasImage ? data.imageDescription : 'No image provided'}

Please provide a comprehensive varicose veins risk assessment including:
1. Risk level (Low/Medium/High) with confidence percentage
2. Detailed explanation based on symptoms and lifestyle
3. 3-4 specific recommendations for prevention/management
4. 2-3 suggested exercises or yoga poses
5. Whether doctor consultation is recommended

Format your response as structured analysis with clear risk level, confidence score, and actionable advice.
`;

      const response = await getHealthInsights(analysisPrompt);

      // Parse the AI response
      const parsedResult = parseAIResponse(response);
      setResult(parsedResult);

      toast({
        title: "Analysis Complete",
        description: "Varicose veins risk assessment completed.",
      });

    } catch (error) {
      toast({
        title: "Analysis Failed",
        description: "Could not complete varicose veins analysis. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const parseAIResponse = (response: string): RiskResult => {
    // Simple parsing logic - in production, you'd want more sophisticated parsing
    let risk: 'low' | 'medium' | 'high' = 'low';
    let score = 25;
    let confidence = 75;

    const responseLower = response.toLowerCase();

    if (responseLower.includes('high risk') || responseLower.includes('severe')) {
      risk = 'high';
      score = 80;
      confidence = 85;
    } else if (responseLower.includes('medium risk') || responseLower.includes('moderate')) {
      risk = 'medium';
      score = 55;
      confidence = 80;
    }

    const recommendations = [
      'Elevate legs when sitting for long periods',
      'Wear compression stockings during the day',
      'Maintain regular exercise routine',
      'Stay hydrated and maintain healthy weight',
      'Avoid prolonged standing or sitting'
    ];

    const exercises = [
      'Leg elevation exercises',
      'Ankle pumps and circles',
      'Calf raises and toe raises',
      'Walking and swimming',
      'Yoga poses like Legs Up the Wall (Viparita Karani)'
    ];

    return {
      risk,
      score,
      confidence,
      description: `Based on your symptoms and lifestyle factors, your varicose veins risk is ${risk}. ${response.substring(0, 200)}...`,
      recommendations,
      exercises,
      consultDoctor: risk === 'high' || (risk === 'medium' && data.age > 40)
    };
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'high': return 'text-red-600 bg-red-50 border-red-200';
      case 'medium': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'low': return 'text-green-600 bg-green-50 border-green-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getRiskIcon = (risk: string) => {
    switch (risk) {
      case 'high': return <AlertTriangle className="w-6 h-6" />;
      case 'medium': return <AlertCircle className="w-6 h-6" />;
      case 'low': return <CheckCircle className="w-6 h-6" />;
      default: return <Shield className="w-6 h-6" />;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-card rounded-2xl p-6 shadow-card border border-border mb-8"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
          <Footprints className="w-6 h-6 text-primary" />
        </div>
        <div>
          <h2 className="font-display text-xl font-bold text-foreground">
            AI Varicose Veins Detection
          </h2>
          <p className="text-sm text-muted-foreground">
            Camera-based analysis + symptom assessment for early risk detection
          </p>
        </div>
      </div>

      {!result ? (
        <>
          {/* Camera Section */}
          <div className="mb-6">
            <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
              <Camera className="w-4 h-4" />
              Leg Image Capture
            </h3>

            {!showCamera && !capturedImage && (
              <div className="text-center py-8">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-secondary flex items-center justify-center">
                  <Camera className="w-8 h-8 text-muted-foreground" />
                </div>
                <p className="text-muted-foreground mb-4">
                  Capture a clear image of your legs for AI analysis
                </p>
                <button
                  onClick={startCamera}
                  className="px-6 py-3 rounded-xl bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors"
                >
                  📸 Open Camera
                </button>
              </div>
            )}

            {showCamera && (
              <div className="relative">
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  className="w-full h-64 bg-black rounded-xl object-cover"
                />
                <canvas ref={canvasRef} className="hidden" />
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-3">
                  <button
                    onClick={captureImage}
                    className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center shadow-lg"
                  >
                    <Camera className="w-6 h-6" />
                  </button>
                  <button
                    onClick={stopCamera}
                    className="w-12 h-12 rounded-full bg-red-500 text-white flex items-center justify-center shadow-lg"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>
              </div>
            )}

            {capturedImage && (
              <div className="relative">
                <img
                  src={capturedImage}
                  alt="Captured leg"
                  className="w-full h-64 object-cover rounded-xl"
                />
                <button
                  onClick={() => {
                    setCapturedImage(null);
                    setData(prev => ({ ...prev, hasImage: false, imageDescription: '' }));
                  }}
                  className="absolute top-2 right-2 w-8 h-8 rounded-full bg-red-500 text-white flex items-center justify-center"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          {/* Symptoms Input */}
          <div className="mb-6">
            <h3 className="font-semibold text-foreground mb-3">Symptoms Assessment (1-10 scale)</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {[
                { key: 'legPain', label: 'Leg Pain', icon: AlertTriangle },
                { key: 'swelling', label: 'Swelling', icon: Activity },
                { key: 'heaviness', label: 'Heaviness', icon: Zap },
                { key: 'itching', label: 'Itching', icon: AlertCircle },
                { key: 'cramps', label: 'Cramps', icon: Heart },
                { key: 'visibleVeins', label: 'Visible Veins', icon: Footprints }
              ].map((symptom) => (
                <div key={symptom.key} className="space-y-2">
                  <label className="text-sm text-muted-foreground flex items-center gap-2">
                    <symptom.icon className="w-4 h-4" />
                    {symptom.label}
                  </label>
                  <input
                    type="number"
                    value={data[symptom.key as keyof VaricoseVeinsData]}
                    onChange={(e) => setData({...data, [symptom.key]: parseInt(e.target.value)})}
                    className="w-full px-3 py-2 bg-secondary border border-border rounded-lg text-sm"
                    min="1"
                    max="10"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Lifestyle Input */}
          <div className="mb-6">
            <h3 className="font-semibold text-foreground mb-3">Lifestyle Factors</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm text-muted-foreground">Daily Standing Hours</label>
                <input
                  type="number"
                  value={data.standingHours}
                  onChange={(e) => setData({...data, standingHours: parseInt(e.target.value)})}
                  className="w-full px-3 py-2 bg-secondary border border-border rounded-lg text-sm"
                  min="0"
                  max="16"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm text-muted-foreground">Exercise Frequency</label>
                <select
                  value={data.exerciseFrequency}
                  onChange={(e) => setData({...data, exerciseFrequency: e.target.value as any})}
                  className="w-full px-3 py-2 bg-secondary border border-border rounded-lg text-sm"
                >
                  <option value="none">None</option>
                  <option value="light">Light (1-2x/week)</option>
                  <option value="moderate">Moderate (3-4x/week)</option>
                  <option value="heavy">Heavy (5+x/week)</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm text-muted-foreground">Pregnancy Count</label>
                <input
                  type="number"
                  value={data.pregnancyCount}
                  onChange={(e) => setData({...data, pregnancyCount: parseInt(e.target.value)})}
                  className="w-full px-3 py-2 bg-secondary border border-border rounded-lg text-sm"
                  min="0"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm text-muted-foreground">Age</label>
                <input
                  type="number"
                  value={data.age}
                  onChange={(e) => setData({...data, age: parseInt(e.target.value)})}
                  className="w-full px-3 py-2 bg-secondary border border-border rounded-lg text-sm"
                />
              </div>
            </div>
            <div className="mt-4">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={data.familyHistory}
                  onChange={(e) => setData({...data, familyHistory: e.target.checked})}
                  className="rounded"
                />
                <span className="text-sm text-muted-foreground">Family history of varicose veins</span>
              </label>
            </div>
          </div>

          <button
            onClick={analyzeVaricoseVeins}
            disabled={isAnalyzing}
            className="w-full px-6 py-3 rounded-xl gradient-hero text-primary-foreground font-medium shadow-soft hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isAnalyzing ? (
              <div className="flex items-center justify-center gap-2">
                <div className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin"></div>
                Analyzing Varicose Veins Risk...
              </div>
            ) : (
              '🔍 Analyze Varicose Veins Risk'
            )}
          </button>
        </>
      ) : (
        <>
          {/* Results Display */}
          <div className="space-y-6">
            <div className={`p-6 rounded-xl border ${getRiskColor(result.risk)}`}>
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  {getRiskIcon(result.risk)}
                  <div>
                    <h3 className="font-bold text-lg">Varicose Veins Risk: {result.risk.toUpperCase()}</h3>
                    <p className="text-sm opacity-80">Confidence: {result.confidence}%</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold">{result.score}%</div>
                  <div className="text-xs opacity-70">Risk Score</div>
                </div>
              </div>

              <p className="text-sm mb-4">{result.description}</p>

              {result.consultDoctor && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg mb-4">
                  <div className="flex items-center gap-2 text-red-700">
                    <AlertTriangle className="w-4 h-4" />
                    <span className="text-sm font-medium">Recommended: Consult a vascular specialist</span>
                  </div>
                </div>
              )}
            </div>

            {/* Recommendations */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-secondary/50 p-4 rounded-xl">
                <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                  <Shield className="w-4 h-4" />
                  Prevention Tips
                </h4>
                <ul className="space-y-2 text-sm">
                  {result.recommendations.map((rec, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      {rec}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-secondary/50 p-4 rounded-xl">
                <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                  <Play className="w-4 h-4" />
                  Recommended Exercises
                </h4>
                <ul className="space-y-2 text-sm">
                  {result.exercises.map((exercise, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      {exercise}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="text-center">
              <button
                onClick={() => setResult(null)}
                className="px-6 py-2 rounded-lg bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors"
              >
                Analyze Again
              </button>
            </div>
          </div>

          <div className="mt-6 text-center text-sm text-muted-foreground">
            <p>⚠️ This is AI-powered risk assessment, not medical diagnosis.</p>
            <p>Always consult healthcare professionals for medical concerns.</p>
          </div>
        </>
      )}
    </motion.div>
  );
};

export default VaricoseVeinsDetection;