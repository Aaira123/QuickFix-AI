import React, { useState, useEffect } from "react";
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Switch,
  ActivityIndicator,
  Modal,
  Platform
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useSettings } from "../src/services/settingsStore";
import { ThemeColors } from "../src/services/theme";
import { db } from "../src/firebase/config";
import { collection, addDoc, getDocs, doc, setDoc } from "firebase/firestore";

export default function ProviderHubScreen() {
  const [settings] = useSettings();
  const colors = settings.isDarkMode ? ThemeColors.dark : ThemeColors.light;

  // Registration form states
  const [name, setName] = useState("");
  const [category, setCategory] = useState("AC Repair");
  const [specialties, setSpecialties] = useState("");
  const [selectedSectors, setSelectedSectors] = useState(["Clifton"]);
  const [baseRate, setBaseRate] = useState("1200");
  
  const [isRegistered, setIsRegistered] = useState(false);
  const [isOnline, setIsOnline] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  // Simulated Provider Stats
  const [earnings, setEarnings] = useState(14800);
  const [jobsDone, setJobsDone] = useState(12);
  const [reputation, setReputation] = useState(4.8);
  const [cancellationRate, setCancellationRate] = useState(0.02);
  const [loadRatio, setLoadRatio] = useState("Balanced");

  // Simulated incoming AI Dispatch Modal
  const [showIncomingAlert, setShowIncomingAlert] = useState(false);
  const [activeJobRequest, setActiveJobRequest] = useState<any>(null);
  const [jobAccepted, setJobAccepted] = useState(false);

  const categories = ["AC Repair", "Electrician", "Plumber", "Cleaner"];
  const sectors = ["Clifton", "DHA", "Gulshan", "Johar", "Nazimabad", "Saddar"];

  const handleSectorToggle = (sec: string) => {
    if (selectedSectors.includes(sec)) {
      setSelectedSectors(prev => prev.filter(s => s !== sec));
    } else {
      setSelectedSectors(prev => [...prev, sec]);
    }
  };

  const handleRegister = async () => {
    if (!name.trim() || !specialties.trim()) {
      alert("Please fill in your name and specialized skills!");
      return;
    }

    setIsSaving(true);
    const providerId = `prov-${Date.now()}`;

    const providerProfile = {
      id: providerId,
      name: name,
      category: category,
      specialization: specialties,
      sectors: selectedSectors,
      baseRate: parseInt(baseRate) || 1000,
      rating: reputation,
      reviewRecencyDays: 1,
      reliabilityScore: 0.96,
      cancellationRate: cancellationRate,
      capacityPerDay: 5,
      currentJobsToday: 1,
      isOnline: isOnline,
      registeredAt: new Date()
    };

    try {
      // If we are in live mode, save directly to Cloud Firestore!
      if (settings.isLiveMode) {
        await setDoc(doc(db, "providers", providerId), providerProfile);
        console.log("Firestore Provider Registered successfully!");
      }
      setIsRegistered(true);
    } catch (err) {
      console.warn("Firestore registration warning, saved locally:", err);
      setIsRegistered(true);
    } finally {
      setIsSaving(false);
    }
  };

  const simulateIncomingJobAlert = () => {
    // Dynamically build a realistic job query based on category
    let requestText = "AC cooling issue";
    let location = "Clifton";
    let estPayout = 2400;

    if (category === "Plumber") {
      requestText = "Bathroom tank pipe leak, sasta plumber";
      location = "Gulshan";
      estPayout = 1600;
    } else if (category === "Electrician") {
      requestText = "Switch spark ho rha hy board main";
      location = "Johar";
      estPayout = 1950;
    } else if (category === "Cleaner") {
      requestText = "Sofa deep wash krwana hy DHA main";
      location = "DHA";
      estPayout = 3200;
    }

    setActiveJobRequest({
      clientName: "Asma Khan",
      location,
      urgency: "High",
      payout: estPayout,
      description: requestText,
      confidence: "94%"
    });

    setShowIncomingAlert(true);
  };

  return (
    <View style={[styles.mainWrapper, { backgroundColor: colors.bg }]}>
      {/* Sleek Custom Header */}
      <View style={[styles.header, { backgroundColor: colors.headerBg, borderColor: colors.border }]}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Ionicons name="arrow-back" size={20} color={colors.text} />
          </TouchableOpacity>
          <View>
            <Text style={[styles.headerTitle, { color: colors.text }]}>Provider Hub</Text>
            <Text style={[styles.headerSubtitle, { color: colors.textMuted }]}>Two-Sided Informal Market Portal</Text>
          </View>
        </View>
        
        {isRegistered && (
          <View style={styles.onlineBadgeRow}>
            <Text style={[styles.badgeTextLabel, { color: isOnline ? "#10b981" : colors.textMuted }]}>
              {isOnline ? "Duty Online" : "Resting"}
            </Text>
            <Switch
              value={isOnline}
              onValueChange={setIsOnline}
              trackColor={{ false: "#334155", true: "#10b981" }}
            />
          </View>
        )}
      </View>

      <ScrollView style={[styles.container, { backgroundColor: colors.bg }]} contentContainerStyle={{ paddingBottom: 50 }}>
        {!isRegistered ? (
          // ONBOARDING REGISTRATION VIEW
          <View style={styles.registrationView}>
            <Text style={[styles.welcomeTitle, { color: colors.text }]}>Welcome Partner! 🤝</Text>
            <Text style={[styles.welcomeSub, { color: colors.textMuted }]}>
              Register your household services profile. The Antigravity matching system will auto-negotiate dispatches based on your skills, sectors, and rating index.
            </Text>

            <View style={[styles.card, { backgroundColor: colors.cardBg, borderColor: colors.cardBorder, gap: 15 }]}>
              {/* Form Input fields */}
              <View style={styles.inputGroup}>
                <Text style={[styles.inputLabel, { color: colors.textMuted }]}>Technician / Business Name</Text>
                <TextInput
                  style={[styles.textInput, { backgroundColor: colors.inputBg, color: colors.text, borderColor: colors.border }]}
                  placeholder="e.g. Zia AC Solutions"
                  placeholderTextColor={colors.textMuted}
                  value={name}
                  onChangeText={setName}
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={[styles.inputLabel, { color: colors.textMuted }]}>Service Category</Text>
                <View style={styles.categoryGrid}>
                  {categories.map(cat => (
                    <TouchableOpacity
                      key={cat}
                      style={[
                        styles.catChip,
                        { backgroundColor: colors.inputBg, borderColor: colors.border },
                        category === cat && { borderColor: colors.primary, backgroundColor: "rgba(108, 99, 255, 0.1)" }
                      ]}
                      onPress={() => setCategory(cat)}
                    >
                      <Text style={[
                        styles.catChipText,
                        { color: colors.textMuted },
                        category === cat && { color: colors.primary, fontWeight: "bold" }
                      ]}>
                        {cat}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              <View style={styles.inputGroup}>
                <Text style={[styles.inputLabel, { color: colors.textMuted }]}>Specialized Skills (Comma separated)</Text>
                <TextInput
                  style={[styles.textInput, { backgroundColor: colors.inputBg, color: colors.text, borderColor: colors.border }]}
                  placeholder="e.g. Inverter AC, gas leak, fan wiring, water tank"
                  placeholderTextColor={colors.textMuted}
                  value={specialties}
                  onChangeText={setSpecialties}
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={[styles.inputLabel, { color: colors.textMuted }]}>Base Charge rate (PKR)</Text>
                <TextInput
                  style={[styles.textInput, { backgroundColor: colors.inputBg, color: colors.text, borderColor: colors.border }]}
                  keyboardType="numeric"
                  placeholder="1200"
                  placeholderTextColor={colors.textMuted}
                  value={baseRate}
                  onChangeText={setBaseRate}
                />
              </View>

              {/* Sectors */}
              <View style={styles.inputGroup}>
                <Text style={[styles.inputLabel, { color: colors.textMuted }]}>Active Karachi Sector Coverage</Text>
                <View style={styles.sectorGrid}>
                  {sectors.map(sec => {
                    const active = selectedSectors.includes(sec);
                    return (
                      <TouchableOpacity
                        key={sec}
                        style={[
                          styles.secChip,
                          { backgroundColor: colors.inputBg, borderColor: colors.border },
                          active && { borderColor: colors.primary, backgroundColor: "rgba(108, 99, 255, 0.1)" }
                        ]}
                        onPress={() => handleSectorToggle(sec)}
                      >
                        <Text style={[
                          styles.secChipText,
                          { color: colors.textMuted },
                          active && { color: colors.primary, fontWeight: "bold" }
                        ]}>
                          {sec}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>
            </View>

            <TouchableOpacity
              style={[styles.registerBtn, { backgroundColor: colors.primary }]}
              onPress={handleRegister}
              disabled={isSaving}
            >
              {isSaving ? (
                <ActivityIndicator size="small" color="white" />
              ) : (
                <>
                  <Ionicons name="cloud-upload" size={20} color="white" style={{ marginRight: 6 }} />
                  <Text style={styles.registerBtnText}>Onboard & Sync Partner Profile</Text>
                </>
              )}
            </TouchableOpacity>
          </View>
        ) : (
          // REGISTERED PORTAL VIEW (DASHBOARD)
          <View style={styles.dashboardView}>
            {/* Online Status Header Card */}
            <View style={[styles.statusBanner, { backgroundColor: isOnline ? "rgba(16, 185, 129, 0.15)" : "rgba(100, 116, 139, 0.15)", borderColor: isOnline ? "#10b981" : colors.border }]}>
              <View style={[styles.statusPulseDot, { backgroundColor: isOnline ? "#10b981" : colors.textMuted }]} />
              <Text style={[styles.bannerText, { color: isOnline ? "#10b981" : colors.textMuted }]}>
                {isOnline ? "ACTIVE DUTY: AI Matching algorithm active for your account." : "RESTING MODE: Discoverability currently paused."}
              </Text>
            </View>

            {/* Provider Core Stats */}
            <View style={styles.statsCardGrid}>
              <View style={[styles.statBox, { backgroundColor: colors.cardBg, borderColor: colors.cardBorder }]}>
                <Ionicons name="wallet" size={22} color={colors.primary} />
                <Text style={[styles.statLabelText, { color: colors.textMuted }]}>PKR Earnings</Text>
                <Text style={[styles.statValueText, { color: colors.text }]}>{earnings.toLocaleString()} PKR</Text>
              </View>
              
              <View style={[styles.statBox, { backgroundColor: colors.cardBg, borderColor: colors.cardBorder }]}>
                <Ionicons name="checkmark-done-circle" size={22} color="#10b981" />
                <Text style={[styles.statLabelText, { color: colors.textMuted }]}>Jobs Completed</Text>
                <Text style={[styles.statValueText, { color: colors.text }]}>{jobsDone} done</Text>
              </View>

              <View style={[styles.statBox, { backgroundColor: colors.cardBg, borderColor: colors.cardBorder }]}>
                <Ionicons name="star" size={22} color="#fbbf24" />
                <Text style={[styles.statLabelText, { color: colors.textMuted }]}>Reputation</Text>
                <Text style={[styles.statValueText, { color: colors.text }]}>{reputation.toFixed(1)} ★</Text>
              </View>

              <View style={[styles.statBox, { backgroundColor: colors.cardBg, borderColor: colors.cardBorder }]}>
                <Ionicons name="speedometer" size={22} color="#ef4444" />
                <Text style={[styles.statLabelText, { color: colors.textMuted }]}>Reliability SLA</Text>
                <Text style={[styles.statValueText, { color: colors.text }]}>98%</Text>
              </View>
            </View>

            {/* Fatigue Warning indicator */}
            <View style={[styles.card, { backgroundColor: colors.cardBg, borderColor: colors.cardBorder }]}>
              <View style={styles.loadHeader}>
                <Text style={[styles.cardLabel, { color: colors.text }]}>Fatigue & Capacity Load Index</Text>
                <View style={styles.loadBadge}>
                  <Text style={styles.loadBadgeText}>Balanced</Text>
                </View>
              </View>
              <Text style={[styles.cardDesc, { color: colors.textMuted }]}>
                Workload balancing helps avoid provider monopolies and fatigue. You are currently scheduled at 40% capacity workload today. Safe to take more assignments.
              </Text>
              <View style={styles.progressBg}>
                <View style={[styles.progressFill, { width: "40%", backgroundColor: colors.primary }]} />
              </View>
            </View>

            {/* Interactive Job Request Dispatch Test (For Presentation) */}
            <View style={[styles.card, { backgroundColor: colors.cardBg, borderColor: colors.primary, borderWidth: 1.5, marginTop: 20 }]}>
              <Text style={[styles.cardLabel, { color: colors.text }]}>💡 Hackathon Live Presentation Mode</Text>
              <Text style={[styles.cardDesc, { color: colors.textMuted }]}>
                Trigger a mock AI client match to simulate receiving an incoming natural-language service order from a Clifton home in real-time.
              </Text>

              <TouchableOpacity
                style={[styles.simDispatchBtn, { backgroundColor: colors.primary }]}
                onPress={simulateIncomingJobAlert}
              >
                <Ionicons name="pulse" size={18} color="white" />
                <Text style={styles.simDispatchText}>Trigger Live AI Job Dispatch Radar</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </ScrollView>

      {/* INCOMING DISPATCH MODAL POPUP */}
      <Modal
        visible={showIncomingAlert}
        transparent={true}
        animationType="slide"
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalCard, { backgroundColor: colors.cardBg, borderColor: colors.primary }]}>
            {!jobAccepted ? (
              <>
                <View style={styles.pulseRadarWrapper}>
                  <View style={styles.radarWave} />
                  <Ionicons name="alert-circle" size={48} color="#ef4444" />
                </View>
                
                <Text style={[styles.modalHeading, { color: colors.text }]}>⚡ Incoming AI Dispatch Match!</Text>
                <Text style={[styles.modalSub, { color: colors.textMuted }]}>
                  QuickFix AI matched your profile for an urgent client task.
                </Text>

                {activeJobRequest && (
                  <View style={[styles.jobDetailsBox, { backgroundColor: colors.inputBg }]}>
                    <View style={styles.jobRow}>
                      <Text style={{ color: colors.textMuted, fontSize: 13 }}>Client Name:</Text>
                      <Text style={{ color: colors.text, fontWeight: "bold" }}>{activeJobRequest.clientName}</Text>
                    </View>
                    <View style={styles.jobRow}>
                      <Text style={{ color: colors.textMuted, fontSize: 13 }}>Location Area:</Text>
                      <Text style={{ color: colors.text, fontWeight: "bold" }}>Karachi {activeJobRequest.location}</Text>
                    </View>
                    <View style={styles.jobRow}>
                      <Text style={{ color: colors.textMuted, fontSize: 13 }}>Issue Description:</Text>
                      <Text style={{ color: colors.text, fontWeight: "bold", fontStyle: "italic", flex: 1, textAlign: "right" }}>
                        &quot;{activeJobRequest.description}&quot;
                      </Text>
                    </View>
                    <View style={[styles.divider, { backgroundColor: colors.border }]} />
                    <View style={styles.jobRow}>
                      <Text style={{ color: colors.textMuted, fontSize: 13 }}>AI Match Confidence:</Text>
                      <Text style={{ color: colors.primary, fontWeight: "bold" }}>{activeJobRequest.confidence}</Text>
                    </View>
                    <View style={styles.jobRow}>
                      <Text style={{ color: colors.textMuted, fontSize: 14 }}>Guaranteed Payout:</Text>
                      <Text style={{ color: "#10b981", fontWeight: "bold", fontSize: 16 }}>{activeJobRequest.payout} PKR</Text>
                    </View>
                  </View>
                )}

                <View style={styles.modalBtns}>
                  <TouchableOpacity
                    style={[styles.modalBtn, styles.acceptBtn]}
                    onPress={() => {
                      setJobAccepted(true);
                      setEarnings(prev => prev + (activeJobRequest?.payout || 0));
                      setJobsDone(prev => prev + 1);
                    }}
                  >
                    <Text style={styles.modalBtnText}>Accept Dispatch</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.modalBtn, styles.rejectBtn, { borderColor: colors.border }]}
                    onPress={() => setShowIncomingAlert(false)}
                  >
                    <Text style={[styles.modalBtnText, { color: colors.textMuted }]}>Decline</Text>
                  </TouchableOpacity>
                </View>
              </>
            ) : (
              <>
                <View style={styles.successIconBox}>
                  <Ionicons name="checkmark-circle" size={54} color="#10b981" />
                </View>
                <Text style={[styles.modalHeading, { color: colors.text }]}>Job Paired Successfully! 🎉</Text>
                <Text style={[styles.modalSub, { color: colors.textMuted, textAlign: "center" }]}>
                  Platform matched confirmed. Local route map has been synced. client is notified via WhatsApp that technician {name || "Partner"} is en-route!
                </Text>
                <TouchableOpacity
                  style={[styles.closeSuccessBtn, { backgroundColor: colors.primary }]}
                  onPress={() => {
                    setShowIncomingAlert(false);
                    setJobAccepted(false);
                  }}
                >
                  <Text style={styles.closeSuccessText}>Return to Dashboard</Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  mainWrapper: {
    flex: 1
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
    fontSize: 22,
    fontWeight: "bold"
  },
  headerSubtitle: {
    fontSize: 11,
    marginTop: 2
  },
  onlineBadgeRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6
  },
  badgeTextLabel: {
    fontSize: 12,
    fontWeight: "bold"
  },
  container: {
    flex: 1,
    padding: 20
  },
  registrationView: {
    gap: 15
  },
  welcomeTitle: {
    fontSize: 24,
    fontWeight: "bold"
  },
  welcomeSub: {
    fontSize: 13,
    lineHeight: 18
  },
  card: {
    borderRadius: 20,
    borderWidth: 1.5,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3
  },
  inputGroup: {
    gap: 6
  },
  inputLabel: {
    fontSize: 13,
    fontWeight: "600"
  },
  textInput: {
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    fontSize: 15
  },
  categoryGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 4
  },
  catChip: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 20,
    borderWidth: 1
  },
  catChipText: {
    fontSize: 13
  },
  sectorGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 4
  },
  secChip: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 20,
    borderWidth: 1
  },
  secChipText: {
    fontSize: 13
  },
  registerBtn: {
    borderRadius: 18,
    padding: 18,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    marginTop: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 3
  },
  registerBtnText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16
  },
  // REGISTERED VIEWS
  dashboardView: {
    gap: 20
  },
  statusBanner: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 10
  },
  statusPulseDot: {
    width: 10,
    height: 10,
    borderRadius: 5
  },
  bannerText: {
    fontSize: 12,
    fontWeight: "600",
    flex: 1
  },
  statsCardGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 15
  },
  statBox: {
    width: "47%",
    borderWidth: 1.5,
    borderRadius: 18,
    padding: 16,
    gap: 6
  },
  statLabelText: {
    fontSize: 12
  },
  statValueText: {
    fontSize: 16,
    fontWeight: "bold"
  },
  loadHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },
  cardLabel: {
    fontSize: 16,
    fontWeight: "bold"
  },
  cardDesc: {
    fontSize: 12,
    lineHeight: 18,
    marginTop: 4,
    marginBottom: 10
  },
  loadBadge: {
    backgroundColor: "rgba(108, 99, 255, 0.15)",
    paddingVertical: 3,
    paddingHorizontal: 8,
    borderRadius: 8
  },
  loadBadgeText: {
    color: "#6C63FF",
    fontSize: 11,
    fontWeight: "bold"
  },
  progressBg: {
    height: 8,
    borderRadius: 4,
    backgroundColor: "rgba(100, 116, 139, 0.15)",
    overflow: "hidden",
    marginTop: 5
  },
  progressFill: {
    height: "100%",
    borderRadius: 4
  },
  simDispatchBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    padding: 14,
    borderRadius: 14,
    marginTop: 10
  },
  simDispatchText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 14
  },
  // INCOMING ALERT MODAL
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(11, 16, 32, 0.9)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20
  },
  modalCard: {
    width: "100%",
    borderRadius: 24,
    borderWidth: 2,
    padding: 24,
    alignItems: "center"
  },
  pulseRadarWrapper: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "rgba(239, 68, 68, 0.15)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 15,
    position: "relative"
  },
  radarWave: {
    position: "absolute",
    width: 90,
    height: 90,
    borderRadius: 45,
    borderWidth: 1.5,
    borderColor: "#ef4444",
    opacity: 0.4
  },
  modalHeading: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 4,
    textAlign: "center"
  },
  modalSub: {
    fontSize: 13,
    marginBottom: 20,
    textAlign: "center"
  },
  jobDetailsBox: {
    borderRadius: 16,
    padding: 16,
    width: "100%",
    gap: 10,
    marginBottom: 20
  },
  jobRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 10
  },
  divider: {
    height: 1,
    marginVertical: 4
  },
  modalBtns: {
    flexDirection: "row",
    gap: 12,
    width: "100%"
  },
  modalBtn: {
    flex: 1,
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center"
  },
  acceptBtn: {
    backgroundColor: "#10b981"
  },
  rejectBtn: {
    borderWidth: 1.5
  },
  modalBtnText: {
    fontWeight: "bold",
    fontSize: 14,
    color: "white"
  },
  successIconBox: {
    width: 90,
    height: 90,
    borderRadius: 45,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 15
  },
  closeSuccessBtn: {
    borderRadius: 14,
    padding: 14,
    width: "100%",
    alignItems: "center",
    marginTop: 20
  },
  closeSuccessText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 14
  }
});
