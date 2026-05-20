import React, { useState, useRef } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  Switch,
  Modal
} from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

// Import Orchestrator services
import { parseRequestWithGemini } from "../src/services/gemini";
import { matchProviders, calculatePriceQuote, classifyComplexity, resolveDispute } from "../src/services/orchestrator";
import { createBooking } from "../src/services/createBooking";
// Theme Config
import { ThemeColors } from "../src/services/theme";

// HIGH-IMPACT COMPONENT: Simulated Real-time GPS Tracker for Karachi Areas
function LiveRouteTracker({ location, providerName, step, colors }: { location: string; providerName: string; step: number; colors: any }) {
  const [progress, setProgress] = useState(0);

  React.useEffect(() => {
    let interval: any;
    if (step === 2) {
      // Animate progress from 0% to 100%
      setProgress(0);
      interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            return 100;
          }
          return prev + 10;
        });
      }, 450);
    } else if (step >= 3) {
      setProgress(100);
    } else {
      setProgress(0);
    }
    return () => clearInterval(interval);
  }, [step]);

  const routes = {
    Clifton: { start: { x: 30, y: 130 }, end: { x: 170, y: 30 }, name: "Marine Promenade Rd" },
    DHA: { start: { x: 170, y: 120 }, end: { x: 40, y: 30 }, name: "Khayaban-e-Ittehad" },
    Gulshan: { start: { x: 30, y: 30 }, end: { x: 170, y: 120 }, name: "University Rd" },
    Johar: { start: { x: 170, y: 25 }, end: { x: 40, y: 125 }, name: "Johar Chowrangi Rd" },
    Nazimabad: { start: { x: 30, y: 75 }, end: { x: 170, y: 75 }, name: "Nawab Siddique Ali Khan Rd" },
    Saddar: { start: { x: 100, y: 130 }, end: { x: 100, y: 30 }, name: "M.A. Jinnah Rd" }
  };

  const route = (routes as any)[location] || routes.Clifton;
  const currentX = route.start.x + (route.end.x - route.start.x) * (progress / 100);
  const currentY = route.start.y + (route.end.y - route.start.y) * (progress / 100);

  return (
    <View style={[styles.trackerContainer, { borderColor: colors.border, backgroundColor: colors.bg }]}>
      <View style={styles.trackerHeader}>
        <Ionicons name="compass" size={16} color={colors.primary} />
        <Text style={[styles.trackerTitle, { color: colors.text }]}>Live GPS Dispatch Radar: Karachi {location}</Text>
      </View>
      
      <View style={[styles.mapCanvas, { backgroundColor: colors.inputBg, borderColor: colors.border }]}>
        {/* Stylized Street Grid Background */}
        <View style={[styles.mapGridLine, { top: 40, left: 0, right: 0, backgroundColor: colors.border, position: "absolute", height: 1 }]} />
        <View style={[styles.mapGridLine, { top: 85, left: 0, right: 0, backgroundColor: colors.border, position: "absolute", height: 1 }]} />
        <View style={[styles.mapGridLine, { top: 120, left: 0, right: 0, backgroundColor: colors.border, position: "absolute", height: 1 }]} />
        <View style={[styles.mapGridLineVertical, { left: 50, top: 0, bottom: 0, backgroundColor: colors.border, position: "absolute", width: 1 }]} />
        <View style={[styles.mapGridLineVertical, { left: 110, top: 0, bottom: 0, backgroundColor: colors.border, position: "absolute", width: 1 }]} />
        <View style={[styles.mapGridLineVertical, { left: 165, top: 0, bottom: 0, backgroundColor: colors.border, position: "absolute", width: 1 }]} />

        {/* Route Path Indicator Line */}
        <View style={[styles.mapRouteLine, {
          left: Math.min(route.start.x, route.end.x),
          top: Math.min(route.start.y, route.end.y),
          width: Math.max(Math.abs(route.end.x - route.start.x), 3),
          height: Math.max(Math.abs(route.end.y - route.start.y), 3),
          borderColor: colors.primary,
          borderStyle: "dashed",
          borderWidth: 1.5,
          position: "absolute",
          opacity: 0.4
        }]} />

        {/* Start Hub Pin */}
        <View style={[styles.mapPin, { left: route.start.x - 8, top: route.start.y - 8, backgroundColor: colors.primary }]}>
          <Ionicons name="construct" size={8} color="white" />
        </View>

        {/* End Point Pin */}
        <View style={[styles.mapPin, { left: route.end.x - 10, top: route.end.y - 10, backgroundColor: "#ef4444" }]}>
          <Ionicons name="home" size={10} color="white" />
        </View>

        {/* Moving Technician Icon */}
        {step === 2 && (
          <View style={[styles.movingAgent, { left: currentX - 12, top: currentY - 12 }]}>
            <View style={[styles.movingAgentPulse, { backgroundColor: colors.primary }]} />
            <View style={[styles.movingAgentIcon, { backgroundColor: colors.primary }]}>
              <Ionicons name="car-sport" size={14} color="white" />
            </View>
          </View>
        )}

        {/* Arrived Glow State */}
        {step >= 3 && (
          <View style={[styles.arrivedGlow, { left: route.end.x - 16, top: route.end.y - 16 }]} />
        )}
      </View>

      <View style={styles.trackerFooter}>
        <Text style={[styles.trackerStreetText, { color: colors.textMuted }]}>
          {step === 2 
            ? `📍 ${providerName} is driving down ${route.name} (${progress}% arrived)...`
            : step >= 3 
              ? `⚡ Agent arrived at destination via ${route.name}!`
              : `⌛ Awaiting GPS telemetry link...`
          }
        </Text>
      </View>
    </View>
  );
}

export default function AI() {
  interface Message {
    id: string;
    sender: string;
    text: string;
    trace?: string[];
    recommendation?: any;
  }
  const [inputText, setInputText] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "m0",
      sender: "ai",
      text: "Assalam-o-Alaikum! Main QuickFix AI Assistant hun. Main aapki household problems ko diagnose karke best professional matching aur transparent pricing calculate kar sakta hun. Describe your issue in Roman Urdu, English, or mixed language!",
      trace: ["Antigravity Orchestrator Initialized.", "Ready to receive multilingual requests."]
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);

  // Universal Theme & State
  const [isDarkMode, setIsDarkMode] = useState(true);
  const colors = isDarkMode ? ThemeColors.dark : ThemeColors.light;

  // Voice recording simulation states
  const [showVoiceModal, setShowVoiceModal] = useState(false);
  const [voiceSeconds, setVoiceSeconds] = useState(3);

  // Settings
  const [isLiveMode, setIsLiveMode] = useState(false); // default to false for bulletproof offline demo compatibility
  const [customApiKey, setCustomApiKey] = useState("");
  const [showSettings, setShowSettings] = useState(false);

  // Trace Console
  const [consoleTrace, setConsoleTrace] = useState([
    "System Status: READY",
    "Agent: Antigravity Core 3.5",
    "Awaiting user maintenance query..."
  ]);
  const [showTrace, setShowTrace] = useState(true);

  // Simulation State
  const [activeBooking, setActiveBooking] = useState<any>(null);
  const [bookingStep, setBookingStep] = useState(0); // 0: None, 1: Confirmed, 2: En-Route, 3: In-Progress, 4: Feedback Completed, 5: Disputed
  const [simulationLogs, setSimulationLogs] = useState<string[]>([]);
  
  // Dispute Modal state
  const [disputeInput, setDisputeInput] = useState("");
  const [disputeResolvedData, setDisputeResolvedData] = useState<any>(null);

  // High-fidelity feedback state
  const [ratingStars, setRatingStars] = useState(0);
  const [showAuditDetails, setShowAuditDetails] = useState(false);

  const scrollViewRef = useRef<ScrollView>(null);

  // Demo Presets to WOW judges during demo video!
  const demoPresets = [
    {
      label: "AC Fail (Clifton)",
      text: "AC bilkul kaam nahi kar raha, kal subah Clifton mein technician chahiye, budget zyada nahi hai."
    },
    {
      label: "Bijli Spark (Gulshan)",
      text: "Bijli ka board spark kr rha hy room main boht urgent chahye electrician Gulshan main"
    },
    {
      label: "Water Leak (Johar)",
      text: "bathroom main tank leak ho raha hy pipes check krwanye hain sasta plumber kal k liye Johar main"
    },
    {
      label: "Sofa Wash (DHA)",
      text: "Sofa aur carpet deep wash krwana hy DHA main custom budget"
    }
  ];

  // Send request to AI Orchestrator
  const handleSend = async (textToSend?: string) => {
    const query = textToSend || inputText;
    if (!query.trim()) return;

    // Reset old booking simulations on new request
    setActiveBooking(null);
    setBookingStep(0);
    setDisputeResolvedData(null);
    setDisputeInput("");
    setRatingStars(0);
    setShowAuditDetails(false);

    // Add user message
    const userMsg = {
      id: `u-${Date.now()}`,
      sender: "user",
      text: query
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText("");
    setIsLoading(true);

    // Initial console traces
    setConsoleTrace([
      `[USER INPUT RECEIVED]: "${query}"`,
      `[ORCHESTRATOR]: Initializing intent extraction...`,
      isLiveMode ? `[ORCHESTRATOR]: Querying live Gemini 1.5 Flash REST API...` : `[ORCHESTRATOR]: Local Smart Parser selected for local stress testing.`
    ]);

    try {
      // 1. Language Parsing & Parameter Extraction (Gemini)
      const parsed = await parseRequestWithGemini(query, customApiKey);
      
      // Update terminal traces
      setConsoleTrace(prev => [
        ...prev,
        ...parsed.reasoningTrace.map((t: string) => `[PARSER TRACE]: ${t}`),
        `[PARSER CONFIDENCE]: ${(parsed.confidenceScore * 100).toFixed(0)}%`,
        `[EXTRACTED ARTIFACTS]: Category: ${parsed.serviceType || "Unknown"}, Sector: ${parsed.location}, Urgency: ${parsed.urgency}, Complexity Override: ${parsed.complexity || "Detecting"}`
      ]);

      // Handle low confidence clarification
      if (!parsed.serviceType || parsed.confidenceScore < 0.6) {
        setIsLoading(false);
        setMessages(prev => [
          ...prev,
          {
            id: `ai-${Date.now()}`,
            sender: "ai",
            text: "Main aapki problem ka exact category samajh nahi saka. Kya aap AC, Electrician, Plumber, ya Cleaning service chahte hain? Apni request ko thora aur clear likhein.",
            trace: parsed.reasoningTrace
          }
        ]);
        return;
      }

      // 2. Job Complexity Classification
      const complexityInfo = classifyComplexity(query);
      setConsoleTrace(prev => [
        ...prev,
        `[COMPLEXITY CLASSIFIER]: Level detected: ${complexityInfo.level} (Multiplier: ${complexityInfo.multiplier}x)`,
        `[COMPLEXITY REASON]: ${complexityInfo.reason}`
      ]);

      // 3. Multi-Factor Provider Matching (6+ Factors)
      setConsoleTrace(prev => [
        ...prev,
        `[MATCHING ENGINE]: Running 6-factor composite algorithm for category "${parsed.serviceType}"...`
      ]);

      const matchedResults = matchProviders({
        category: parsed.serviceType,
        userSector: parsed.location,
        description: query,
        priceSensitivity: parsed.priceSensitivity
      });

      if (matchedResults.length === 0) {
        setIsLoading(false);
        setMessages(prev => [
          ...prev,
          {
            id: `ai-${Date.now()}`,
            sender: "ai",
            text: `Afsoos! Is waqt ${parsed.location} area mein koi bhi ${parsed.serviceType} available nahi hai.`,
            trace: ["No active providers matched filter."]
          }
        ]);
        return;
      }

      // Output matching details to trace console
      matchedResults.forEach((res, i) => {
        setConsoleTrace(prev => [
          ...prev,
          `[MATCHER]: #${i+1} ${res.provider.name} - Score: ${res.compositeScore}%`
        ]);
      });

      // Select top provider
      const primaryMatch = matchedResults[0];
      setConsoleTrace(prev => [
        ...prev,
        `[DECISION ENGINE]: Recommended Provider: "${primaryMatch.provider.name}" (Score: ${primaryMatch.compositeScore}%).`,
        `[DECISION REASON]: Selected based on direct sector activity, skill specializations, and highest operational reliability.`
      ]);

      // 4. Dynamic Pricing Calculation
      const priceQuote = calculatePriceQuote({
        provider: primaryMatch.provider,
        urgency: parsed.urgency,
        complexity: complexityInfo.level,
        travelTimeMin: primaryMatch.travelTimeMin
      });

      setConsoleTrace(prev => [
        ...prev,
        `[PRICING ENGINE]: Quote Estimated. Base: ${priceQuote.baseRate} PKR, Travel: +${priceQuote.distanceFee} PKR, Complexity: +${priceQuote.complexitySurcharge} PKR, Surge: +${priceQuote.urgencySurge + priceQuote.demandSurge} PKR. Total: ${priceQuote.total} PKR.`,
        `[ORCHESTRATOR SUCCESS]: Rendered matching proposal card.`
      ]);

      // Add AI reply message
      setMessages(prev => [
        ...prev,
        {
          id: `ai-${Date.now()}`,
          sender: "ai",
          text: `Main ne aapki request analyze kar li hai. Aapko **${complexityInfo.level}** level ka **${parsed.serviceType}** issue hai jo **${parsed.urgency.toUpperCase()}** urgency par schedule hona chahiye.\n\nMere dynamic multi-factor matching engine ne aapke liye best professional select kiya hai!`,
          recommendation: {
            provider: primaryMatch.provider,
            matchScore: primaryMatch.compositeScore,
            travelTime: primaryMatch.travelTimeMin,
            quote: priceQuote,
            complexity: complexityInfo.level,
            urgency: parsed.urgency,
            location: parsed.location,
            allMatches: matchedResults // store backup for cancellation stress test
          },
          trace: parsed.reasoningTrace
        }
      ]);

    } catch (err) {
      console.error(err);
      setMessages(prev => [
        ...prev,
        {
          id: `ai-${Date.now()}`,
          sender: "ai",
          text: "Orchestrator error occurred while matching. Please retry or adjust API Key settings.",
          trace: ["Exception caught during agent process."]
        }
      ]);
    } finally {
      setIsLoading(false);
      setTimeout(() => scrollViewRef.current?.scrollToEnd({ animated: true }), 100);
    }
  };

  // Simulated voice dictation loop
  const triggerVoiceDictation = () => {
    setShowVoiceModal(true);
    setVoiceSeconds(3);

    // Countdown and automatic transcription trigger
    const interval = setInterval(() => {
      setVoiceSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setShowVoiceModal(false);
          // Transcribe a Roman Urdu maintenance query
          const simulatedSpeech = "AC ka filter cleaning krwani hy Gulshan main subah budget km hy";
          handleSend(simulatedSpeech);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  // Confirm booking and start simulation
  const handleConfirmBooking = (recommendation: any) => {
    setActiveBooking(recommendation);
    setBookingStep(1); // Confirmed
    setRatingStars(0);
    
    const logs = [
      `[SIMULATOR]: Booking Created at ${new Date().toLocaleTimeString()}`,
      `[SIMULATOR]: Dispatching request to ${recommendation.provider.name}...`,
      `[SIMULATOR]: Provider confirmed appointment! Calendar updated.`,
      `[SIMULATOR]: SMS & WhatsApp confirmation sent to both user and provider.`
    ];
    setSimulationLogs(logs);

    setConsoleTrace(prev => [
      ...prev,
      `[EVENT TRACE]: Booking ID: B-${Math.floor(Math.random()*9000+1000)} Confirmed.`,
      `[EVENT TRACE]: Scheduled Provider "${recommendation.provider.name}" on-site slot.`
    ]);

    // Save to Firebase Firestore in the background!
    const firestoreBookingData = {
      providerId: recommendation.provider.id,
      providerName: recommendation.provider.name,
      category: recommendation.provider.category,
      location: recommendation.location,
      urgency: recommendation.urgency,
      complexity: recommendation.complexity,
      totalCost: recommendation.quote.total
    };

    createBooking(firestoreBookingData).then(docId => {
      if (docId) {
        setSimulationLogs(prev => [
          ...prev,
          `⚡ [FIREBASE DATA SYNCHRONIZED]: Real-time Firestore document B-${docId.substring(0, 6).toUpperCase()} created successfully!`
        ]);
        setConsoleTrace(prev => [
          ...prev,
          `[FIREBASE TRACE]: Document B-${docId} saved securely to Cloud Firestore.`
        ]);
      } else {
        setSimulationLogs(prev => [
          ...prev,
          `⚠️ [FIREBASE SYNCHRONIZATION]: Saved locally (Firebase connection offline or restricted rules).`
        ]);
      }
    }).catch(err => {
      console.log("Firebase sync error: ", err);
    });

    // Simulate automatic reminder alert after 2 seconds
    setTimeout(() => {
      setSimulationLogs(prev => [
        ...prev,
        `⏰ [AUTOMATED ALERT]: 30-minute booking reminder sent via WhatsApp & SMS.`,
        `💬 WhatsApp Alert: "Salam! QuickFix reminder: Apka ${recommendation.provider.category} task ${recommendation.location} me ${recommendation.provider.name} ke sath scheduled hai. ETA: ${recommendation.travelTime} mins."`
      ]);
      setConsoleTrace(prev => [
        ...prev,
        `[REMINDER ENGINE]: Dispatching automated pre-arrival notification to client and provider.`
      ]);
    }, 2000);

    // Simulate en-route transitions after 5 seconds
    setTimeout(() => {
      setBookingStep(2); // En-Route
      setSimulationLogs(prev => [
        ...prev,
        `[SIMULATOR]: Status UPDATE: Provider is now EN-ROUTE 🚀`,
        `[SIMULATOR]: Current travel estimate to ${recommendation.location} area: ~${recommendation.travelTime} minutes.`,
        `[SIMULATOR]: GPS Coordinates shared. Real-time maps tracing active.`
      ]);
    }, 5000);

    // Simulate in-progress after 9 seconds
    setTimeout(() => {
      setBookingStep(3); // In-Progress
      setSimulationLogs(prev => [
        ...prev,
        `[SIMULATOR]: Status UPDATE: Provider ARRIVED on location! 🔧`,
        `[SIMULATOR]: Service is now IN-PROGRESS.`,
        `[SIMULATOR]: Work checklist locked: (1. Diagnose Issue, 2. Safety Review, 3. Complete repair).`
      ]);
    }, 9000);
  };

  // Trigger active SMS & WhatsApp reminder alerts (MANDATORY REQUIREMENT)
  const triggerBookingReminder = () => {
    if (!activeBooking) return;
    
    setSimulationLogs(prev => [
      ...prev,
      `⏰ [AUTOMATED ALERTS BROADCAST]: Broadcasting scheduled task reminders...`,
      `💬 Outgoing WhatsApp: "Salam! QuickFix Reminder: Apka ${activeBooking.provider.category} task ${activeBooking.location} me ${activeBooking.provider.name} ke sath scheduled hai."`,
      `📱 Outgoing SMS: Reminder broadcasted successfully to provider ${activeBooking.provider.name} and client.`
    ]);

    setConsoleTrace(prev => [
      ...prev,
      `[REMINDER ENGINE]: Broadcasted dual-channel SMS/WhatsApp reminders to prevent double-booking.`
    ]);
  };

  // Stress Test 1: Provider Cancellation (Reschedule)
  const triggerProviderCancellation = () => {
    if (!activeBooking) return;
    
    setSimulationLogs(prev => [
      ...prev,
      `❌ [ALERT]: Provider "${activeBooking.provider.name}" reported an emergency delay and CANCELLED the booking!`,
      `[ORCHESTRATOR]: Running Auto-Recovery rescheduling protocols...`
    ]);

    setConsoleTrace(prev => [
      ...prev,
      `[EXCEPTION HANDLING]: Active provider cancellation detected! SLA Breach recovery active.`,
      `[ORCHESTRATOR]: Searching matching backup list...`
    ]);

    // Find backup provider (index 1 from all matches)
    const backupMatch = activeBooking.allMatches.find((m: any) => m.provider.id !== activeBooking.provider.id);

    if (!backupMatch) {
      setSimulationLogs(prev => [
        ...prev,
        `❌ [ORCHESTRATOR FALLBACK]: No suitable backup provider available in ${activeBooking.location} area right now. Initiating premium waitlist assignment and 500 PKR wallet credit.`
      ]);
      return;
    }

    setTimeout(() => {
      // Re-calculate price for backup
      const newQuote = calculatePriceQuote({
        provider: backupMatch.provider,
        urgency: activeBooking.urgency,
        complexity: activeBooking.complexity,
        travelTimeMin: backupMatch.travelTime
      });

      // Update active booking to backup provider!
      const rescheduledBooking = {
        ...activeBooking,
        provider: backupMatch.provider,
        travelTime: backupMatch.travelTime,
        quote: newQuote
      };

      setActiveBooking(rescheduledBooking);
      setBookingStep(2); // Set back to En-Route for the new provider

      setSimulationLogs(prev => [
        ...prev,
        `✅ [ORCHESTRATOR SUCCESS]: Successfully auto-rescheduled!`,
        `[ORCHESTRATOR]: Assigned next-best provider: "${backupMatch.provider.name}" (Score: ${backupMatch.compositeScore}%).`,
        `[ORCHESTRATOR]: travel estimate updated: ~${backupMatch.travelTime} mins.`,
        `[ORCHESTRATOR]: Surge pricing locked. No surge penalty applied for system reallocation.`
      ]);

      setConsoleTrace(prev => [
        ...prev,
        `[RESCHEDULED SUCCESSFULLY]: Swapped cancelled provider for "${backupMatch.provider.name}".`,
        `[RESCHEDULED REASON]: Backup reliability score (${(backupMatch.provider.reliabilityScore*100).toFixed(0)}%) passed safety threshold.`
      ]);
    }, 1500);
  };

  // File Dispute Workflow
  const handleDisputeSubmit = () => {
    if (!disputeInput.trim()) return;

    const result = resolveDispute({
      disputeReason: disputeInput,
      booking: activeBooking,
      provider: activeBooking.provider
    });

    setDisputeResolvedData(result);
    setBookingStep(5); // Disputed state

    setConsoleTrace(prev => [
      ...prev,
      `[DISPUTE SUBMITTED]: Reason: "${disputeInput}"`,
      ...result.traces.map(t => `[DISPUTE ENGINE]: ${t}`),
      `[DISPUTE RESOLUTION]: Action taken: ${result.actionTaken}. Refund: ${result.refundAmount} PKR.`
    ]);

    setSimulationLogs(prev => [
      ...prev,
      `⚠️ [DISPUTE RECEIVED]: User filed formal dispute: "${disputeInput}"`,
      `[DISPUTE DECISION]: ${result.resolutionText}`,
      `[DISPUTE ACTION]: status changed to RESOLVED - ${result.actionTaken}`
    ]);
  };

  // Complete Service Feedback simulation
  const completeService = () => {
    setBookingStep(4); // Feedback Completed
    setSimulationLogs(prev => [
      ...prev,
      `🎉 [SUCCESS]: Job completed successfully by ${activeBooking.provider.name}!`,
      `[SIMULATOR]: Evidence uploaded (Photo checklist: OK).`,
      `[SIMULATOR]: User feedback submitted. Reputation scores updated.`
    ]);
    
    setConsoleTrace(prev => [
      ...prev,
      `[TRANSACTION COMPLETED]: Rating submitted. Feedback incorporated.`,
      `[DATABASE SYNCHRONIZED]: Provider reliability score adjusted slightly.`
    ]);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={[styles.mainContainer, { backgroundColor: colors.bg }]}
    >
      {/* Sleek Glowing Header */}
      <View style={[styles.header, { backgroundColor: colors.headerBg, borderColor: colors.border }]}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
          <TouchableOpacity onPress={() => router.push("/")} style={styles.backBtn}>
            <Ionicons name="arrow-back" size={20} color={colors.text} />
          </TouchableOpacity>
          <View>
            <Text style={[styles.headerTitle, { color: colors.text }]}>
              QuickFix <Text style={styles.accentText}>AI</Text>
            </Text>
            <Text style={[styles.headerSubtitle, { color: colors.textMuted }]}>Antigravity Service Orchestrator</Text>
          </View>
        </View>
        <View style={styles.headerIcons}>
          <TouchableOpacity 
            style={[styles.iconBtn, { backgroundColor: colors.inputBg }]} 
            onPress={() => setIsDarkMode(!isDarkMode)}
          >
            <Ionicons name={isDarkMode ? "sunny" : "moon"} size={20} color={colors.text} />
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.iconBtn, { backgroundColor: colors.inputBg }, showTrace && styles.iconActive]} 
            onPress={() => setShowTrace(!showTrace)}
          >
            <Ionicons name="terminal" size={20} color={showTrace ? "#6C63FF" : colors.text} />
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.iconBtn, { backgroundColor: colors.inputBg }, showSettings && styles.iconActive]} 
            onPress={() => setShowSettings(!showSettings)}
          >
            <Ionicons name="settings" size={20} color={showSettings ? "#6C63FF" : colors.text} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Settings Modal (Overlay-ish drawer) */}
      {showSettings && (
        <View style={[styles.settingsPanel, { backgroundColor: colors.headerBg, borderColor: colors.accent }]}>
          <View style={styles.settingsHeader}>
            <Text style={[styles.settingsTitle, { color: colors.text }]}>Orchestrator Settings</Text>
            <TouchableOpacity onPress={() => setShowSettings(false)}>
              <Ionicons name="close" size={24} color={colors.text} />
            </TouchableOpacity>
          </View>
          
          <View style={styles.settingRow}>
            <View>
              <Text style={[styles.settingLabel, { color: colors.text }]}>Use Live Gemini API</Text>
              <Text style={[styles.settingDesc, { color: colors.textMuted }]}>Send queries to real Gemini model online</Text>
            </View>
            <Switch
              value={isLiveMode}
              onValueChange={setIsLiveMode}
              trackColor={{ false: "#334155", true: colors.primary }}
            />
          </View>

          {isLiveMode && (
            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, { color: colors.textMuted }]}>Gemini API Key</Text>
              <TextInput
                style={[styles.keyInput, { backgroundColor: colors.bg, color: colors.text, borderColor: colors.border }]}
                placeholder="Enter Gemini API key (AIzaSy...)"
                placeholderTextColor={colors.textMuted}
                secureTextEntry
                value={customApiKey}
                onChangeText={setCustomApiKey}
              />
              <Text style={[styles.inputHelp, { color: colors.textMuted }]}>Leaves empty to use default system key.</Text>
            </View>
          )}
          
          <TouchableOpacity 
            style={[styles.closeSettingsBtn, { backgroundColor: colors.primary }]}
            onPress={() => setShowSettings(false)}
          >
            <Text style={styles.closeSettingsText}>Save & Apply Settings</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Main Layout containing Chat Feed and Terminal Console */}
      <View style={styles.contentContainer}>
        {/* LEFT COLUMN/TOP ROW: Chat Feed */}
        <ScrollView
          ref={scrollViewRef}
          style={styles.chatFeed}
          contentContainerStyle={styles.chatContent}
        >
          {messages.map((msg, i) => (
            <View key={msg.id || i}>
              <View
                style={[
                  styles.msgContainer,
                  msg.sender === "user" ? styles.userMsgAlign : styles.aiMsgAlign
                ]}
              >
                {msg.sender === "ai" && (
                  <View style={[styles.robotAvatar, { backgroundColor: colors.inputBg, borderColor: colors.primary }]}>
                    <Text style={styles.avatarText}>🤖</Text>
                  </View>
                )}
                <View
                  style={[
                    styles.msgBubble,
                    msg.sender === "user" ? 
                      [styles.userBubble, { backgroundColor: colors.primary }] : 
                      [styles.aiBubble, { backgroundColor: colors.cardBg, borderColor: colors.cardBorder }]
                  ]}
                >
                  <Text style={[styles.msgText, { color: msg.sender === "user" ? "white" : colors.text }]}>{msg.text}</Text>
                </View>
              </View>

              {/* Dynamic recommendation card from matched results */}
              {msg.recommendation && !activeBooking && (
                <View style={[styles.cardContainer, { backgroundColor: colors.headerBg, borderColor: colors.primary }]}>
                  <View style={styles.cardHeader}>
                    <View style={styles.badgeWrapper}>
                      <Text style={[styles.badgeText, { color: colors.primary }]}>❄️ {msg.recommendation.provider.category}</Text>
                      <View style={[styles.scoreBadge, { borderColor: colors.primary, backgroundColor: "rgba(108, 99, 255, 0.15)" }]}>
                        <Text style={[styles.scoreText, { color: colors.primary }]}>{msg.recommendation.matchScore}% MATCH</Text>
                      </View>
                    </View>
                    <Text style={[styles.providerName, { color: colors.text }]}>{msg.recommendation.provider.name}</Text>
                    <Text style={[styles.providerSpec, { color: colors.textMuted }]}>{msg.recommendation.provider.specialization}</Text>
                  </View>
                  
                  <View style={[styles.cardStats, { backgroundColor: colors.inputBg }]}>
                    <View style={styles.statRow}>
                      <Text style={[styles.statLabel, { color: colors.textMuted }]}>⭐ Rating:</Text>
                      <Text style={[styles.statValue, { color: colors.text }]}>{msg.recommendation.provider.rating} / 5.0 ({msg.recommendation.provider.reviewRecencyDays}d ago)</Text>
                    </View>
                    <View style={styles.statRow}>
                      <Text style={[styles.statLabel, { color: colors.textMuted }]}>⚡ ETA:</Text>
                      <Text style={[styles.statValue, { color: colors.text }]}>~{msg.recommendation.travelTime} mins ({msg.recommendation.location})</Text>
                    </View>
                    <View style={styles.statRow}>
                      <Text style={[styles.statLabel, { color: colors.textMuted }]}>🤝 Reliability:</Text>
                      <Text style={[styles.statValue, { color: colors.text }]}>{(msg.recommendation.provider.reliabilityScore * 100).toFixed(0)}%</Text>
                    </View>
                  </View>

                  {/* Visual 6-Factor Matching Audit details */}
                  <TouchableOpacity
                    style={[styles.auditToggleBtn, { backgroundColor: colors.inputBg, borderColor: colors.border }]}
                    onPress={() => setShowAuditDetails(!showAuditDetails)}
                  >
                    <Ionicons name="analytics" size={16} color={colors.primary} />
                    <Text style={[styles.auditToggleText, { color: colors.text }]}>
                      {showAuditDetails ? "Hide AI Match Audit Logs" : "Show AI Match Audit Logs 📊"}
                    </Text>
                    <Ionicons name={showAuditDetails ? "chevron-up" : "chevron-down"} size={14} color={colors.textMuted} style={{ marginLeft: "auto" }} />
                  </TouchableOpacity>

                  {showAuditDetails && (
                    <View style={[styles.auditContainer, { backgroundColor: colors.inputBg, borderColor: colors.border }]}>
                      <Text style={[styles.auditHeading, { color: colors.text }]}>🤖 Match Reasoning (6-Factor System Audit)</Text>
                      {msg.recommendation.traces.map((trace: string, idx: number) => {
                        let iconName = "ellipse";
                        if (trace.toLowerCase().includes("proximity") || trace.toLowerCase().includes("active in") || trace.toLowerCase().includes("not locally")) {
                          iconName = "location";
                        } else if (trace.toLowerCase().includes("specialized") || trace.toLowerCase().includes("category expertise")) {
                          iconName = "ribbon";
                        } else if (trace.toLowerCase().includes("rating")) {
                          iconName = "star";
                        } else if (trace.toLowerCase().includes("on-time")) {
                          iconName = "construct";
                        } else if (trace.toLowerCase().includes("price") || trace.toLowerCase().includes("sensitivity")) {
                          iconName = "cash";
                        } else if (trace.toLowerCase().includes("capacity") || trace.toLowerCase().includes("booked")) {
                          iconName = "people";
                        }
                        
                        return (
                          <View key={idx} style={styles.auditRow}>
                            <Ionicons name={iconName as any} size={15} color={colors.primary} style={{ marginRight: 8, marginTop: 2 }} />
                            <Text style={[styles.auditText, { color: colors.text }]}>{trace}</Text>
                          </View>
                        );
                      })}
                    </View>
                  )}

                  <View style={[styles.divider, { backgroundColor: colors.border }]} />
                  
                  <View style={styles.pricingDetails}>
                    <Text style={[styles.pricingTitle, { color: colors.text }]}>Dynamic Fare Quote Breakdown</Text>
                    <View style={styles.priceRow}>
                      <Text style={[styles.priceLabel, { color: colors.textMuted }]}>Base Service rate:</Text>
                      <Text style={[styles.priceVal, { color: colors.text }]}>{msg.recommendation.quote.baseRate} PKR</Text>
                    </View>
                    <View style={styles.priceRow}>
                      <Text style={[styles.priceLabel, { color: colors.textMuted }]}>Travel Surcharge ({msg.recommendation.travelTime} mins):</Text>
                      <Text style={[styles.priceVal, { color: colors.text }]}>+{msg.recommendation.quote.distanceFee} PKR</Text>
                    </View>
                    {msg.recommendation.quote.complexitySurcharge > 0 && (
                      <View style={styles.priceRow}>
                        <Text style={[styles.priceLabel, { color: colors.textMuted }]}>Complexity Surcharge ({msg.recommendation.complexity}):</Text>
                        <Text style={[styles.priceVal, { color: colors.text }]}>+{msg.recommendation.quote.complexitySurcharge} PKR</Text>
                      </View>
                    )}
                    {msg.recommendation.quote.urgencySurge > 0 && (
                      <View style={styles.priceRow}>
                        <Text style={[styles.priceLabel, { color: colors.textMuted }]}>Urgency Surge ({msg.recommendation.urgency}):</Text>
                        <Text style={[styles.priceVal, { color: colors.text }]}>+{msg.recommendation.quote.urgencySurge} PKR</Text>
                      </View>
                    )}
                    {msg.recommendation.quote.demandSurge > 0 && (
                      <View style={styles.priceRow}>
                        <Text style={[styles.priceLabel, { color: colors.textMuted }]}>High Provider Demand Surge:</Text>
                        <Text style={[styles.priceVal, { color: colors.text }]}>+{msg.recommendation.quote.demandSurge} PKR</Text>
                      </View>
                    )}
                    <View style={styles.priceRow}>
                      <Text style={[styles.priceLabel, { color: colors.textMuted }]}>Loyalty Discount:</Text>
                      <Text style={[styles.priceVal, { color: "#10b981" }]}>-{msg.recommendation.quote.loyaltyDiscount} PKR</Text>
                    </View>
                    <View style={[styles.priceRow, styles.totalRow, { borderColor: colors.border }]}>
                      <Text style={[styles.totalLabel, { color: colors.text }]}>Estimated Fair Cost:</Text>
                      <Text style={[styles.totalVal, { color: colors.primary }]}>{msg.recommendation.quote.total} PKR</Text>
                    </View>
                  </View>

                  <TouchableOpacity
                    style={[styles.confirmBtn, { backgroundColor: colors.primary }]}
                    onPress={() => handleConfirmBooking(msg.recommendation)}
                  >
                    <Text style={styles.confirmBtnText}>Confirm & Book Service</Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>
          ))}

          {/* Active Booking Simulation State Box */}
          {activeBooking && (
            <View style={[styles.simContainer, { backgroundColor: colors.cardBg, borderColor: colors.cardBorder }]}>
              <View style={styles.simHeader}>
                <Ionicons name="analytics" size={22} color={colors.primary} />
                <Text style={[styles.simTitle, { color: colors.text }]}>Active Agentic Job Lifecycle Simulator</Text>
              </View>

              {/* Status Stepper */}
              <View style={styles.stepper}>
                <View style={[styles.stepDot, bookingStep >= 1 && { backgroundColor: colors.primary }]}>
                  <Text style={styles.stepNum}>1</Text>
                </View>
                <View style={[styles.stepLine, bookingStep >= 2 && { backgroundColor: colors.primary }]} />
                <View style={[styles.stepDot, bookingStep >= 2 && { backgroundColor: colors.primary }]}>
                  <Text style={styles.stepNum}>2</Text>
                </View>
                <View style={[styles.stepLine, bookingStep >= 3 && { backgroundColor: colors.primary }]} />
                <View style={[styles.stepDot, bookingStep >= 3 && { backgroundColor: colors.primary }]}>
                  <Text style={styles.stepNum}>3</Text>
                </View>
                <View style={[styles.stepLine, bookingStep >= 4 && { backgroundColor: colors.primary }]} />
                <View style={[styles.stepDot, bookingStep >= 4 && { backgroundColor: colors.primary }]}>
                  <Text style={styles.stepNum}>4</Text>
                </View>
              </View>
              
              <View style={styles.stepLabels}>
                <Text style={[styles.stepLabelText, { color: colors.textMuted }, bookingStep >= 1 && { color: colors.text, fontWeight: "bold" }]}>Booked</Text>
                <Text style={[styles.stepLabelText, { color: colors.textMuted }, bookingStep >= 2 && { color: colors.text, fontWeight: "bold" }]}>En-Route</Text>
                <Text style={[styles.stepLabelText, { color: colors.textMuted }, bookingStep >= 3 && { color: colors.text, fontWeight: "bold" }]}>Arrived</Text>
                <Text style={[styles.stepLabelText, { color: colors.textMuted }, bookingStep >= 4 && { color: colors.text, fontWeight: "bold" }]}>Finished</Text>
              </View>

              {/* Live Animated Map GPS Radar */}
              {(bookingStep === 2 || bookingStep === 3) && (
                <LiveRouteTracker
                  location={activeBooking.location}
                  providerName={activeBooking.provider.name}
                  step={bookingStep}
                  colors={colors}
                />
              )}

              {/* Live Logs from simulation */}
              <View style={[styles.simConsole, { backgroundColor: colors.bg, borderColor: colors.border }]}>
                {simulationLogs.map((log, index) => (
                  <Text key={index} style={styles.simLogLine}>{log}</Text>
                ))}
              </View>

              {/* Stress-test Controls (Crucial for presentation!) */}
              <View style={[styles.stressTestContainer, { backgroundColor: colors.inputBg, borderColor: colors.border }]}>
                <Text style={[styles.stressTestHeading, { color: colors.text }]}>💡 Hackathon Live Stress-Test Scenarios</Text>
                
                <View style={styles.stressButtonsGrid}>
                  {/* Active Booking Reminder trigger */}
                  {bookingStep === 1 && (
                    <TouchableOpacity 
                      style={[styles.stressBtn, { backgroundColor: "#25d366" }]}
                      onPress={triggerBookingReminder}
                    >
                      <Ionicons name="logo-whatsapp" size={16} color="white" />
                      <Text style={styles.stressBtnText}>Trigger SMS & WhatsApp Reminder</Text>
                    </TouchableOpacity>
                  )}

                  {/* Cancel Stress Test */}
                  {bookingStep === 2 && (
                    <TouchableOpacity 
                      style={[styles.stressBtn, styles.dangerBtn]}
                      onPress={triggerProviderCancellation}
                    >
                      <Ionicons name="close-circle" size={16} color="white" />
                      <Text style={styles.stressBtnText}>Trigger Provider Cancel</Text>
                    </TouchableOpacity>
                  )}
                  
                  {/* Service Complete Trigger */}
                  {bookingStep === 3 && (
                    <TouchableOpacity 
                      style={[styles.stressBtn, styles.successBtn]}
                      onPress={completeService}
                    >
                      <Ionicons name="checkmark-circle" size={16} color="white" />
                      <Text style={styles.stressBtnText}>Simulate Completion</Text>
                    </TouchableOpacity>
                  )}

                  {/* Dispute Triggers */}
                  {(bookingStep === 4 || bookingStep === 5) && !disputeResolvedData && (
                    <View style={styles.disputeSection}>
                      <Text style={[styles.disputeSub, { color: colors.text }]}>File Dispute / Complain (Stress Test 2):</Text>
                      <View style={styles.disputeForm}>
                        <TextInput
                          style={[styles.disputeInput, { backgroundColor: colors.bg, color: colors.text }]}
                          placeholder="e.g. Work is not good or price is expensive"
                          placeholderTextColor={colors.textMuted}
                          value={disputeInput}
                          onChangeText={setDisputeInput}
                        />
                        <TouchableOpacity
                          style={[styles.disputeSubmitBtn, { backgroundColor: colors.primary }]}
                          onPress={handleDisputeSubmit}
                        >
                          <Text style={styles.disputeSubmitText}>Resolve</Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                  )}
                </View>

                {/* Dispute resolution outcome display */}
                {disputeResolvedData && (
                  <View style={[styles.disputeResultBox, { backgroundColor: colors.bg }]}>
                    <Text style={styles.disputeResultHeader}>⚖️ Antigravity Dispute Resolution Verdict</Text>
                    <Text style={[styles.disputeResultText, { color: colors.text }]}>{disputeResolvedData.resolutionText}</Text>
                    <View style={styles.badgeWrapper}>
                      <View style={styles.disputeBadge}>
                        <Text style={styles.disputeBadgeText}>{disputeResolvedData.actionTaken}</Text>
                      </View>
                      {disputeResolvedData.refundAmount > 0 && (
                        <View style={styles.refundBadge}>
                          <Text style={styles.refundBadgeText}>+{disputeResolvedData.refundAmount} PKR REFUND</Text>
                        </View>
                      )}
                    </View>
                  </View>
                )}
              </View>

              {/* Finished State: Elegant Receipt & Interactive Rating Stamp */}
              {bookingStep === 4 && (
                <View style={[styles.receiptCard, { backgroundColor: colors.inputBg, borderColor: colors.border }]}>
                  <View style={styles.receiptStamp}>
                    <Text style={styles.receiptStampText}>PAID via QuickFix Wallet</Text>
                  </View>
                  <Text style={[styles.receiptHeader, { color: colors.text }]}>🧾 Official Job Invoice</Text>
                  
                  <View style={styles.receiptRow}>
                    <Text style={{ color: colors.textMuted }}>Job Category:</Text>
                    <Text style={{ color: colors.text, fontWeight: "bold" }}>{activeBooking.provider.category}</Text>
                  </View>
                  <View style={styles.receiptRow}>
                    <Text style={{ color: colors.textMuted }}>Assigned Partner:</Text>
                    <Text style={{ color: colors.text, fontWeight: "bold" }}>{activeBooking.provider.name}</Text>
                  </View>
                  <View style={styles.receiptRow}>
                    <Text style={{ color: colors.textMuted }}>Location Area:</Text>
                    <Text style={{ color: colors.text, fontWeight: "bold" }}>{activeBooking.location} (Karachi)</Text>
                  </View>

                  <View style={[styles.dottedLine, { borderColor: colors.border }]} />

                  <View style={styles.receiptRow}>
                    <Text style={{ color: colors.textMuted }}>Base Service Fare:</Text>
                    <Text style={{ color: colors.text }}>{activeBooking.quote.baseRate} PKR</Text>
                  </View>
                  <View style={styles.receiptRow}>
                    <Text style={{ color: colors.textMuted }}>Distance Fee ({activeBooking.travelTime}m):</Text>
                    <Text style={{ color: colors.text }}>+{activeBooking.quote.distanceFee} PKR</Text>
                  </View>
                  {activeBooking.quote.complexitySurcharge > 0 && (
                    <View style={styles.receiptRow}>
                      <Text style={{ color: colors.textMuted }}>Complexity Fee ({activeBooking.complexity}):</Text>
                      <Text style={{ color: colors.text }}>+{activeBooking.quote.complexitySurcharge} PKR</Text>
                    </View>
                  )}
                  <View style={styles.receiptRow}>
                    <Text style={{ color: colors.textMuted }}>Loyalty Rebate:</Text>
                    <Text style={{ color: "#10b981" }}>-{activeBooking.quote.loyaltyDiscount} PKR</Text>
                  </View>

                  <View style={[styles.dottedLine, { borderColor: colors.border }]} />

                  <View style={styles.receiptTotalRow}>
                    <Text style={{ color: colors.text, fontWeight: "bold", fontSize: 15 }}>Amount Charged:</Text>
                    <Text style={{ color: colors.primary, fontWeight: "bold", fontSize: 17 }}>{activeBooking.quote.total} PKR</Text>
                  </View>

                  {/* Interactive Star Rating Form */}
                  <View style={styles.ratingBox}>
                    <Text style={[styles.ratingPrompt, { color: colors.text }]}>Rate Partner&apos;s Workmanship:</Text>
                    <View style={styles.starRow}>
                      {[1, 2, 3, 4, 5].map((star) => (
                        <TouchableOpacity
                          key={star}
                          onPress={() => {
                            setRatingStars(star);
                            setConsoleTrace(prev => [
                              ...prev,
                              `[FEEDBACK SUBMITTED]: User rated active provider ${star}★ out of 5!`,
                              `[DATABASE UPDATE]: Recalculating provider's reputation and matching ranking priority...`
                            ]);
                          }}
                        >
                          <Ionicons 
                            name={star <= ratingStars ? "star" : "star-outline"} 
                            size={28} 
                            color={star <= ratingStars ? "#f59e0b" : colors.textMuted} 
                            style={{ marginHorizontal: 4 }}
                          />
                        </TouchableOpacity>
                      ))}
                    </View>
                    {ratingStars > 0 && (
                      <Text style={styles.ratingSuccessText}>Thank you! Reliability metrics updated in real-time!</Text>
                    )}
                  </View>
                </View>
              )}

              {bookingStep === 4 && (
                <TouchableOpacity
                  style={[styles.confirmBtn, { backgroundColor: "#10b981", marginTop: 15 }]}
                  onPress={() => {
                    setActiveBooking(null);
                    setBookingStep(0);
                    setMessages(prev => [
                      ...prev,
                      {
                        id: `ai-${Date.now()}`,
                        sender: "ai",
                        text: "Boht shukriya service use karne ka! Main ne providers aur databases update kar diye hain. Kya main aapki kisi aur kaam mein madad kar sakta hun?",
                        trace: ["Active cycle completed. DB update triggered."]
                      }
                    ]);
                  }}
                >
                  <Text style={styles.confirmBtnText}>Finish & Clear Simulator</Text>
                </TouchableOpacity>
              )}
            </View>
          )}

          {isLoading && (
            <View style={[styles.loadingBubble, { backgroundColor: colors.cardBg, borderColor: colors.cardBorder }]}>
              <ActivityIndicator size="small" color={colors.primary} />
              <Text style={[styles.loadingText, { color: colors.textMuted }]}>Antigravity is thinking...</Text>
            </View>
          )}
        </ScrollView>

        {/* RIGHT COLUMN/BOTTOM ROW: Collapsible Antigravity Console Reasoning Traces (MANDATORY) */}
        {showTrace && (
          <View style={[styles.traceContainer, { backgroundColor: colors.headerBg, borderColor: colors.border }]}>
            <View style={[styles.traceHeader, { borderColor: colors.border }]}>
              <View style={{ flexDirection: "row", alignItems: "center", gap: 5 }}>
                <View style={styles.greenDot} />
                <Text style={styles.traceTitle}>Antigravity Agentic Reason Trace Logs</Text>
              </View>
              <TouchableOpacity onPress={() => setShowTrace(false)}>
                <Ionicons name="chevron-down" size={18} color={colors.textMuted} />
              </TouchableOpacity>
            </View>
            <ScrollView 
              style={styles.traceLogs}
              contentContainerStyle={{ paddingBottom: 15 }}
              nestedScrollEnabled={true}
            >
              {consoleTrace.map((log, index) => (
                <Text key={index} style={styles.traceLine}>{log}</Text>
              ))}
            </ScrollView>
          </View>
        )}
      </View>

      {/* Preset Chips Panel (Easy entry for quick demos) */}
      {!activeBooking && (
        <View style={styles.presetsWrapper}>
          <Text style={[styles.presetsLabel, { color: colors.textMuted }]}>Click preset queries to test:</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.presetScroll}>
            {demoPresets.map((preset, index) => (
              <TouchableOpacity
                key={index}
                style={[styles.presetChip, { backgroundColor: colors.cardBg, borderColor: colors.cardBorder }]}
                onPress={() => {
                  setInputText(preset.text);
                  handleSend(preset.text);
                }}
              >
                <Text style={[styles.presetChipText, { color: colors.textMuted }]}>{preset.label}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      )}

      {/* Footer Chat Input Bar */}
      {!activeBooking && (
        <View style={[styles.footerInput, { backgroundColor: colors.headerBg, borderColor: colors.border }]}>
          <TextInput
            style={[styles.textInput, { backgroundColor: colors.inputBg, color: colors.text }]}
            placeholder="Type your issue..."
            placeholderTextColor={colors.textMuted}
            value={inputText}
            onChangeText={setInputText}
            onSubmitEditing={() => handleSend()}
          />
          <TouchableOpacity 
            style={[styles.sendBtn, { backgroundColor: "#ef4444", marginRight: 8 }]} 
            onPress={triggerVoiceDictation}
          >
            <Ionicons name="mic" size={20} color="white" />
          </TouchableOpacity>
          <TouchableOpacity style={[styles.sendBtn, { backgroundColor: colors.primary }]} onPress={() => handleSend()}>
            <Ionicons name="send" size={20} color="white" />
          </TouchableOpacity>
        </View>
      )}

      {/* SIMULATED VOICE RECORDING OVERLAY WAVE MODAL */}
      <Modal
        visible={showVoiceModal}
        transparent={true}
        animationType="fade"
      >
        <View style={styles.voiceOverlay}>
          <View style={styles.voiceCard}>
            <Text style={styles.voiceTitle}>🎤 AI Voice Assistant Dictating...</Text>
            <Text style={styles.voiceSub}>Listening to your Roman Urdu service request...</Text>
            
            {/* Pulsating Wave Simulation circles */}
            <View style={styles.waveContainer}>
              <View style={styles.waveOuter} />
              <View style={styles.waveInner}>
                <Ionicons name="mic" size={32} color="white" />
              </View>
            </View>

            <Text style={styles.speechPreview}>
              &quot;AC ka filter cleaning krwani hy Gulshan main subah budget...&quot;
            </Text>

            <Text style={styles.voiceTimer}>Auto-transcribing in {voiceSeconds}s</Text>
          </View>
        </View>
      </Modal>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
  },
  header: {
    height: Platform.OS === "ios" ? 110 : 80,
    paddingTop: Platform.OS === "ios" ? 50 : 25,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },
  backBtn: {
    padding: 8,
    borderRadius: 10,
    backgroundColor: "rgba(100, 116, 139, 0.15)"
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "bold",
    letterSpacing: 0.5
  },
  accentText: {
    color: "#6C63FF"
  },
  headerSubtitle: {
    fontSize: 12,
    marginTop: 2
  },
  headerIcons: {
    flexDirection: "row",
    gap: 8
  },
  iconBtn: {
    padding: 8,
    borderRadius: 10,
  },
  iconActive: {
    backgroundColor: "#2e3a5f"
  },
  contentContainer: {
    flex: 1,
    flexDirection: "column"
  },
  chatFeed: {
    flex: 2,
    paddingHorizontal: 15
  },
  chatContent: {
    paddingTop: 15,
    paddingBottom: 30
  },
  msgContainer: {
    flexDirection: "row",
    marginBottom: 15,
    alignItems: "flex-end"
  },
  userMsgAlign: {
    justifyContent: "flex-end"
  },
  aiMsgAlign: {
    justifyContent: "flex-start"
  },
  robotAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 8,
    borderWidth: 1,
  },
  avatarText: {
    fontSize: 16
  },
  msgBubble: {
    maxWidth: "80%",
    padding: 14,
    borderRadius: 18
  },
  userBubble: {
    borderBottomRightRadius: 2,
  },
  aiBubble: {
    borderBottomLeftRadius: 2,
    borderWidth: 1,
  },
  msgText: {
    fontSize: 15,
    lineHeight: 22
  },
  loadingBubble: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    padding: 14,
    borderRadius: 18,
    maxWidth: 200,
    borderWidth: 1,
    marginTop: 10
  },
  loadingText: {
    fontSize: 14
  },
  // Recommendation Proposal Card
  cardContainer: {
    borderWidth: 2,
    borderRadius: 20,
    padding: 20,
    marginVertical: 15,
    shadowColor: "#6C63FF",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5
  },
  cardHeader: {
    marginBottom: 12
  },
  badgeWrapper: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8
  },
  badgeText: {
    fontWeight: "bold",
    fontSize: 14
  },
  scoreBadge: {
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 8,
    borderWidth: 1,
  },
  scoreText: {
    fontSize: 11,
    fontWeight: "bold"
  },
  providerName: {
    fontSize: 20,
    fontWeight: "bold"
  },
  providerSpec: {
    fontSize: 13,
    marginTop: 4
  },
  cardStats: {
    padding: 12,
    borderRadius: 12,
    gap: 6
  },
  statRow: {
    flexDirection: "row",
    justifyContent: "space-between"
  },
  statLabel: {
    fontSize: 13
  },
  statValue: {
    fontWeight: "bold",
    fontSize: 13
  },
  divider: {
    height: 1,
    marginVertical: 12
  },
  pricingDetails: {
    gap: 6
  },
  pricingTitle: {
    fontWeight: "bold",
    fontSize: 14,
    marginBottom: 6
  },
  priceRow: {
    flexDirection: "row",
    justifyContent: "space-between"
  },
  priceLabel: {
    fontSize: 13
  },
  priceVal: {
    fontSize: 13
  },
  totalRow: {
    marginTop: 8,
    borderTopWidth: 1,
    paddingTop: 8
  },
  totalLabel: {
    fontWeight: "bold",
    fontSize: 15
  },
  totalVal: {
    fontWeight: "bold",
    fontSize: 18
  },
  confirmBtn: {
    padding: 15,
    borderRadius: 15,
    marginTop: 15,
    alignItems: "center"
  },
  confirmBtnText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16
  },
  // Simulation Active Tracking Box
  simContainer: {
    borderRadius: 20,
    padding: 20,
    marginVertical: 15,
    borderWidth: 1,
  },
  simHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 20
  },
  simTitle: {
    fontWeight: "bold",
    fontSize: 16
  },
  stepper: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 10
  },
  stepDot: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#334155",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1
  },
  stepNum: {
    color: "white",
    fontWeight: "bold",
    fontSize: 12
  },
  stepLine: {
    flex: 1,
    height: 3,
    backgroundColor: "#334155",
    marginHorizontal: -5
  },
  stepLabels: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 1,
    marginTop: 8,
    marginBottom: 20
  },
  stepLabelText: {
    fontSize: 12,
    textAlign: "center",
    width: 60
  },
  simConsole: {
    padding: 15,
    borderRadius: 12,
    borderWidth: 1,
    gap: 4
  },
  simLogLine: {
    color: "#38bdf8",
    fontFamily: Platform.OS === "ios" ? "Courier" : "monospace",
    fontSize: 12
  },
  // Stress test panel
  stressTestContainer: {
    marginTop: 15,
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
  },
  stressTestHeading: {
    fontWeight: "bold",
    fontSize: 13,
    marginBottom: 10
  },
  stressButtonsGrid: {
    flexDirection: "column",
    gap: 10
  },
  stressBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    paddingVertical: 10,
    borderRadius: 8
  },
  dangerBtn: {
    backgroundColor: "#ef4444"
  },
  successBtn: {
    backgroundColor: "#10b981"
  },
  stressBtnText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 13
  },
  disputeSection: {
    gap: 6
  },
  disputeSub: {
    fontSize: 12,
    fontWeight: "bold"
  },
  disputeForm: {
    flexDirection: "row",
    gap: 8
  },
  disputeInput: {
    flex: 1,
    padding: 10,
    borderRadius: 8,
    fontSize: 13
  },
  disputeSubmitBtn: {
    paddingHorizontal: 15,
    borderRadius: 8,
    justifyContent: "center"
  },
  disputeSubmitText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 13
  },
  disputeResultBox: {
    marginTop: 12,
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#d97706"
  },
  disputeResultHeader: {
    color: "#d97706",
    fontWeight: "bold",
    fontSize: 13,
    marginBottom: 4
  },
  disputeResultText: {
    fontSize: 13,
    lineHeight: 18
  },
  disputeBadge: {
    backgroundColor: "rgba(217, 119, 6, 0.2)",
    paddingVertical: 3,
    paddingHorizontal: 6,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: "#d97706",
    marginTop: 8
  },
  disputeBadgeText: {
    color: "#fbbf24",
    fontSize: 10,
    fontWeight: "bold"
  },
  refundBadge: {
    backgroundColor: "rgba(16, 185, 129, 0.2)",
    paddingVertical: 3,
    paddingHorizontal: 6,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: "#10b981",
    marginTop: 8
  },
  refundBadgeText: {
    color: "#34d399",
    fontSize: 10,
    fontWeight: "bold"
  },
  // Trace terminal console styles (Collapsible sidebar/bottom panel)
  traceContainer: {
    borderTopWidth: 2,
    height: 180,
    padding: 15
  },
  traceHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
    borderBottomWidth: 1,
    paddingBottom: 6
  },
  greenDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#10b981"
  },
  traceTitle: {
    fontSize: 12,
    fontWeight: "bold",
    textTransform: "uppercase",
    letterSpacing: 0.5
  },
  traceLogs: {
    flex: 1
  },
  traceLine: {
    color: "#4ade80",
    fontFamily: Platform.OS === "ios" ? "Courier" : "monospace",
    fontSize: 11,
    lineHeight: 16
  },
  // Preset Query Chips
  presetsWrapper: {
    paddingHorizontal: 15,
    paddingBottom: 8
  },
  presetsLabel: {
    fontSize: 12,
    marginBottom: 6
  },
  presetScroll: {
    flexDirection: "row"
  },
  presetChip: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 20,
    marginRight: 8,
    borderWidth: 1,
  },
  presetChipText: {
    fontSize: 12
  },
  // Input footer
  footerInput: {
    padding: 15,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    borderTopWidth: 1,
  },
  textInput: {
    flex: 1,
    padding: 15,
    borderRadius: 15,
    fontSize: 15
  },
  sendBtn: {
    width: 50,
    height: 50,
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center"
  },
  // Settings Panel drawer
  settingsPanel: {
    position: "absolute",
    top: Platform.OS === "ios" ? 110 : 80,
    left: 0,
    right: 0,
    borderBottomWidth: 2,
    padding: 20,
    zIndex: 999,
    gap: 15
  },
  settingsHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },
  settingsTitle: {
    fontSize: 18,
    fontWeight: "bold"
  },
  settingRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },
  settingLabel: {
    fontSize: 14,
    fontWeight: "bold"
  },
  settingDesc: {
    fontSize: 11
  },
  inputGroup: {
    gap: 6
  },
  inputLabel: {
    fontSize: 13
  },
  keyInput: {
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
  },
  inputHelp: {
    fontSize: 11
  },
  closeSettingsBtn: {
    padding: 12,
    borderRadius: 10,
    alignItems: "center"
  },
  closeSettingsText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 14
  },
  // Simulated Voice dictation UI styles
  voiceOverlay: {
    flex: 1,
    backgroundColor: "rgba(11, 16, 32, 0.9)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20
  },
  voiceCard: {
    width: "100%",
    backgroundColor: "#161D33",
    borderWidth: 2,
    borderColor: "#ef4444",
    borderRadius: 24,
    padding: 30,
    alignItems: "center"
  },
  voiceTitle: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 8
  },
  voiceSub: {
    color: "#94a3b8",
    fontSize: 13,
    marginBottom: 30,
    textAlign: "center"
  },
  waveContainer: {
    width: 120,
    height: 120,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 30
  },
  waveOuter: {
    position: "absolute",
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "rgba(239, 68, 68, 0.2)",
    borderWidth: 1.5,
    borderColor: "#ef4444"
  },
  waveInner: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: "#ef4444",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#ef4444",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8
  },
  speechPreview: {
    color: "white",
    fontSize: 15,
    fontStyle: "italic",
    textAlign: "center",
    lineHeight: 22,
    backgroundColor: "#0B1020",
    padding: 15,
    borderRadius: 12,
    width: "100%",
    marginBottom: 20
  },
  voiceTimer: {
    color: "#ef4444",
    fontWeight: "bold",
    fontSize: 13
  },
  // GPS Route Tracker styles
  trackerContainer: {
    borderWidth: 1,
    borderRadius: 16,
    padding: 12,
    marginVertical: 12,
  },
  trackerHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 8,
  },
  trackerTitle: {
    fontSize: 12,
    fontWeight: "bold",
  },
  mapCanvas: {
    height: 160,
    borderRadius: 12,
    borderWidth: 1,
    overflow: "hidden",
    position: "relative",
  },
  mapGridLine: {
    opacity: 0.15,
  },
  mapGridLineVertical: {
    opacity: 0.15,
  },
  mapRouteLine: {
    borderStyle: "dashed",
  },
  mapPin: {
    position: "absolute",
    width: 16,
    height: 16,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 3,
    zIndex: 5,
  },
  movingAgent: {
    position: "absolute",
    width: 24,
    height: 24,
    justifyContent: "center",
    alignItems: "center",
    zIndex: 10,
  },
  movingAgentPulse: {
    position: "absolute",
    width: 32,
    height: 32,
    borderRadius: 16,
    opacity: 0.3,
  },
  movingAgentIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  arrivedGlow: {
    position: "absolute",
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "rgba(16, 185, 129, 0.4)",
    borderWidth: 2,
    borderColor: "#10b981",
    zIndex: 4,
  },
  trackerFooter: {
    marginTop: 8,
  },
  trackerStreetText: {
    fontSize: 11,
    fontWeight: "600",
  },
  // Invoice / Receipt Card styles
  receiptCard: {
    borderWidth: 1.5,
    borderRadius: 18,
    padding: 18,
    marginVertical: 12,
    position: "relative",
    overflow: "hidden",
  },
  receiptHeader: {
    fontSize: 15,
    fontWeight: "bold",
    marginBottom: 12,
  },
  receiptRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginVertical: 4,
  },
  dottedLine: {
    borderWidth: 1,
    borderStyle: "dashed",
    marginVertical: 10,
    opacity: 0.3,
  },
  receiptTotalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginVertical: 6,
  },
  ratingBox: {
    marginTop: 15,
    alignItems: "center",
  },
  ratingPrompt: {
    fontSize: 13,
    fontWeight: "bold",
    marginBottom: 8,
  },
  starRow: {
    flexDirection: "row",
    justifyContent: "center",
  },
  ratingSuccessText: {
    color: "#10b981",
    fontSize: 11,
    fontWeight: "bold",
    marginTop: 10,
    textAlign: "center",
  },
  receiptStamp: {
    position: "absolute",
    top: 15,
    right: -25,
    backgroundColor: "#10b981",
    paddingVertical: 4,
    paddingHorizontal: 30,
    transform: [{ rotate: "35deg" }],
    zIndex: 10,
  },
  receiptStampText: {
    color: "white",
    fontSize: 9,
    fontWeight: "bold",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  auditToggleBtn: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    marginTop: 10,
    gap: 8
  },
  auditToggleText: {
    fontSize: 13,
    fontWeight: "bold",
  },
  auditContainer: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 12,
    marginTop: 12,
    gap: 8,
  },
  auditHeading: {
    fontSize: 12,
    fontWeight: "bold",
    marginBottom: 4,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  auditRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginVertical: 2,
  },
  auditText: {
    fontSize: 12,
    lineHeight: 16,
    flex: 1,
  }
});
