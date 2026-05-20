import React, { useState } from "react";
import { useLocalSearchParams, router } from "expo-router";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Platform,
  Modal
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

// Global Theme system
import { ThemeColors } from "../src/services/theme";

export default function BookingScreen() {
  const params = useLocalSearchParams();
  const [selected, setSelected] = useState(params.serviceType ? String(params.serviceType) : "");
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const colors = isDarkMode ? ThemeColors.dark : ThemeColors.light;

  const services = [
    {
      title: "AC Repair",
      subtitle: "Cooling & gas refill",
      emoji: "❄️",
    },
    {
      title: "Electrician",
      subtitle: "Wiring & switches",
      emoji: "⚡",
    },
    {
      title: "Plumber",
      subtitle: "Leakage & pipe fixing",
      emoji: "🔧",
    },
    {
      title: "Cleaner",
      subtitle: "Home deep cleaning",
      emoji: "🧹",
    },
  ];

  const handleBookingConfirm = () => {
    if (!selected) {
      alert("Please select a service category first!");
      return;
    }
    setShowSuccessModal(true);
  };

  return (
    <View style={[styles.mainWrapper, { backgroundColor: colors.bg }]}>
      {/* Sleek Custom Header */}
      <View style={[styles.header, { backgroundColor: colors.headerBg, borderColor: colors.border }]}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
          <TouchableOpacity onPress={() => router.push("/")} style={styles.backBtn}>
            <Ionicons name="arrow-back" size={20} color={colors.text} />
          </TouchableOpacity>
          <View>
            <Text style={[styles.headerTitle, { color: colors.text }]}>Book Service</Text>
            <Text style={[styles.headerSubtitle, { color: colors.textMuted }]}>Smart Matching Engine</Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.themeToggle}
          onPress={() => setIsDarkMode(!isDarkMode)}
        >
          <Ionicons name={isDarkMode ? "sunny" : "moon"} size={22} color={colors.text} />
        </TouchableOpacity>
      </View>

      <ScrollView style={[styles.container, { backgroundColor: colors.bg }]}>
        <Text style={[styles.subheading, { color: colors.textMuted }]}>
          Select a localized task category. The Antigravity orchestrator will automatically match scheduling and calculate fair dynamic pricing.
        </Text>

        {services.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={[
              styles.card, 
              { backgroundColor: colors.cardBg, borderColor: colors.cardBorder },
              selected === item.title && [styles.activeCard, { borderColor: colors.primary }]
            ]}
            onPress={() => setSelected(item.title)}
          >
            <Text style={styles.emoji}>{item.emoji}</Text>

            <View style={{ flex: 1 }}>
              <Text style={[styles.cardTitle, { color: colors.text }]}>{item.title}</Text>
              <Text style={[styles.cardSubtitle, { color: colors.textMuted }]}>{item.subtitle}</Text>
            </View>

            {selected === item.title && (
              <Ionicons name="checkmark-circle" size={24} color={colors.primary} />
            )}
          </TouchableOpacity>
        ))}

        <TouchableOpacity 
          style={[styles.button, { backgroundColor: colors.primary }]}
          onPress={handleBookingConfirm}
        >
          <Text style={styles.buttonText}>Book {selected || "Service"}</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* CONFIRMED BOOKING POPUP OVERLAY */}
      <Modal
        visible={showSuccessModal}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowSuccessModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalCard, { backgroundColor: colors.cardBg, borderColor: colors.cardBorder }]}>
            <View style={styles.iconCircle}>
              <Ionicons name="sparkles" size={40} color="white" />
            </View>
            
            <Text style={[styles.modalHeading, { color: colors.text }]}>Booking Confirmed! ⚡</Text>
            <Text style={[styles.modalDesc, { color: colors.textMuted }]}>
              Antigravity Orchestrator has successfully assigned a verified local professional for your **{selected}** job.
            </Text>

            <View style={styles.modalMetaBox}>
              <View style={styles.modalMetaRow}>
                <Text style={[styles.metaLabel, { color: colors.textMuted }]}>Location area:</Text>
                <Text style={[styles.metaValue, { color: colors.text }]}>Karachi Clifton</Text>
              </View>
              <View style={styles.modalMetaRow}>
                <Text style={[styles.metaLabel, { color: colors.textMuted }]}>Assigned Provider:</Text>
                <Text style={[styles.metaValue, { color: colors.text }]}>Zia AC / Sajid Electrical</Text>
              </View>
              <View style={styles.modalMetaRow}>
                <Text style={[styles.metaLabel, { color: colors.textMuted }]}>Assigned timing:</Text>
                <Text style={[styles.metaValue, { color: colors.text }]}>Today, 10:00 AM</Text>
              </View>
            </View>

            <TouchableOpacity 
              style={[styles.goToDashBtn, { backgroundColor: colors.primary }]}
              onPress={() => {
                setShowSuccessModal(false);
                router.push("/dashboard");
              }}
            >
              <Text style={styles.goToDashText}>View Job Status Dashboard</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.cancelModalBtn}
              onPress={() => setShowSuccessModal(false)}
            >
              <Text style={[styles.cancelModalText, { color: colors.textMuted }]}>Go back</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  mainWrapper: {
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
    fontSize: 22,
    fontWeight: "bold"
  },
  headerSubtitle: {
    fontSize: 11,
    marginTop: 2
  },
  themeToggle: {
    padding: 8,
    borderRadius: 10,
    backgroundColor: "rgba(100, 116, 139, 0.15)"
  },
  container: {
    flex: 1,
    padding: 20,
  },
  subheading: {
    marginTop: 10,
    marginBottom: 30,
    fontSize: 14,
    lineHeight: 20
  },
  card: {
    padding: 20,
    borderRadius: 20,
    marginBottom: 18,
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
    borderWidth: 2,
  },
  activeCard: {
    backgroundColor: "rgba(108, 99, 255, 0.08)",
  },
  emoji: {
    fontSize: 28,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
  },
  cardSubtitle: {
    marginTop: 4,
    fontSize: 13
  },
  button: {
    padding: 18,
    borderRadius: 18,
    marginTop: 30,
    marginBottom: 50,
  },
  buttonText: {
    color: "white",
    textAlign: "center",
    fontSize: 18,
    fontWeight: "bold",
  },
  // Success Confirmation Popup Overlay
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(11, 16, 32, 0.85)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20
  },
  modalCard: {
    width: "100%",
    borderRadius: 24,
    borderWidth: 2,
    padding: 24,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10
  },
  iconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#10b981",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
    shadowColor: "#10b981",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8
  },
  modalHeading: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10
  },
  modalDesc: {
    fontSize: 14,
    textAlign: "center",
    lineHeight: 20,
    marginBottom: 20,
    paddingHorizontal: 10
  },
  modalMetaBox: {
    width: "100%",
    backgroundColor: "rgba(100, 116, 139, 0.1)",
    borderRadius: 15,
    padding: 15,
    gap: 8,
    marginBottom: 20
  },
  modalMetaRow: {
    flexDirection: "row",
    justifyContent: "space-between"
  },
  metaLabel: {
    fontSize: 13
  },
  metaValue: {
    fontSize: 13,
    fontWeight: "bold"
  },
  goToDashBtn: {
    width: "100%",
    padding: 15,
    borderRadius: 14,
    alignItems: "center"
  },
  goToDashText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 15
  },
  cancelModalBtn: {
    marginTop: 15
  },
  cancelModalText: {
    fontSize: 14,
    fontWeight: "bold"
  }
});
