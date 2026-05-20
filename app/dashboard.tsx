import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  Platform
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";

// Theme Configuration
import { ThemeColors } from "../src/services/theme";

export default function DashboardScreen() {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const colors = isDarkMode ? ThemeColors.dark : ThemeColors.light;

  // Mock Active Bookings List
  const activeBookings = [
    {
      id: "B-1082",
      service: "AC Repair",
      provider: "Zia AC Solutions",
      status: "In-Progress",
      date: "Today, 10:00 AM",
      cost: "2,350 PKR",
      complexity: "Intermediate"
    },
    {
      id: "B-1044",
      service: "Plumbing Fixes",
      provider: "Irfan Plumber",
      status: "Completed",
      date: "Yesterday, 04:30 PM",
      cost: "1,400 PKR",
      complexity: "Basic"
    }
  ];

  // Provider Workload balance metrics (Utilization index to prevent fatigue & monopoly)
  const providerUtilization = [
    { name: "Zia AC Solutions", load: "40%", barColor: "#10b981", status: "Fair Workload" },
    { name: "Kamran Cooling Tech", load: "85%", barColor: "#ef4444", status: "High Fatigue Alert" },
    { name: "Sajid Electrician", load: "30%", barColor: "#10b981", status: "Available" },
    { name: "Asif Wiring", load: "50%", barColor: "#3b82f6", status: "Balanced" }
  ];

  // Demand forecasting by Area (Karachi Areas)
  const demandForecast = [
    { sector: "Clifton", demand: "High (Surge: +15%)", color: "#ef4444" },
    { sector: "Gulshan", demand: "Medium (Surge: 0%)", color: "#3b82f6" },
    { sector: "DHA", demand: "Critical (Surge: +20%)", color: "#b91c1c" },
    { sector: "Johar", demand: "Low (Surge: 0%)", color: "#10b981" }
  ];

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.bg }]}>
      {/* Sleek Custom Header */}
      <View style={[styles.header, { backgroundColor: colors.headerBg, borderColor: colors.border }]}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
          <TouchableOpacity onPress={() => router.push("/")} style={styles.backBtn}>
            <Ionicons name="arrow-back" size={20} color={colors.text} />
          </TouchableOpacity>
          <View>
            <Text style={[styles.headerTitle, { color: colors.text }]}>Dashboard</Text>
            <Text style={[styles.headerSubtitle, { color: colors.textMuted }]}>QuickFix Orchestration Hub</Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.themeToggle}
          onPress={() => setIsDarkMode(!isDarkMode)}
        >
          <Ionicons name={isDarkMode ? "sunny" : "moon"} size={22} color={colors.text} />
        </TouchableOpacity>
      </View>

      <View style={styles.body}>
        {/* SECTION 1: Active User Bookings */}
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Active Service Bookings</Text>
        
        {activeBookings.map((bk, index) => (
          <View 
            key={index} 
            style={[
              styles.bookingCard, 
              { backgroundColor: colors.cardBg, borderColor: colors.cardBorder }
            ]}
          >
            <View style={styles.cardTop}>
              <View style={styles.serviceMeta}>
                <Text style={[styles.serviceTitle, { color: colors.text }]}>🛠️ {bk.service}</Text>
                <Text style={[styles.bkId, { color: colors.textMuted }]}>ID: {bk.id}</Text>
              </View>
              <View style={[
                styles.statusBadge, 
                { backgroundColor: bk.status === "In-Progress" ? "rgba(108, 99, 255, 0.2)" : "rgba(16, 185, 129, 0.2)",
                  borderColor: bk.status === "In-Progress" ? colors.primary : "#10b981" }
              ]}>
                <Text style={[
                  styles.statusText, 
                  { color: bk.status === "In-Progress" ? "#8c85ff" : "#34d399" }
                ]}>
                  {bk.status}
                </Text>
              </View>
            </View>

            <View style={styles.divider} />

            <View style={styles.cardDetails}>
              <View style={styles.detailRow}>
                <Text style={[styles.detailLabel, { color: colors.textMuted }]}>Provider:</Text>
                <Text style={[styles.detailValue, { color: colors.text }]}>{bk.provider}</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={[styles.detailLabel, { color: colors.textMuted }]}>Timing Slot:</Text>
                <Text style={[styles.detailValue, { color: colors.text }]}>{bk.date}</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={[styles.detailLabel, { color: colors.textMuted }]}>Job Level:</Text>
                <Text style={[styles.detailValue, { color: colors.text }]}>{bk.complexity}</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={[styles.detailLabel, { color: colors.textMuted }]}>Total Cost:</Text>
                <Text style={[styles.costVal, { color: colors.primary }]}>{bk.cost}</Text>
              </View>
            </View>
          </View>
        ))}

        {/* SECTION 2: Provider workload utilization (MANDATORY REQUIREMENT) */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: colors.text, marginBottom: 4 }]}>Provider Workload Balancer</Text>
          <Text style={[styles.sectionSubtitle, { color: colors.textMuted }]}>
            Work distribution to prevent monopolies and fatigue.
          </Text>
        </View>

        <View style={[styles.statsCard, { backgroundColor: colors.cardBg, borderColor: colors.cardBorder }]}>
          {providerUtilization.map((prov, index) => (
            <View key={index} style={styles.utilRow}>
              <View style={styles.utilHeader}>
                <Text style={[styles.utilName, { color: colors.text }]}>{prov.name}</Text>
                <Text style={[styles.utilLoad, { color: prov.barColor }]}>{prov.load} ({prov.status})</Text>
              </View>
              <View style={styles.progressBarBg}>
                <View style={[styles.progressBarFill, { width: prov.load as any, backgroundColor: prov.barColor }]} />
              </View>
            </View>
          ))}
        </View>

        {/* SECTION 3: Dynamic Sector Demand Forecasting (MANDATORY REQUIREMENT) */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: colors.text, marginBottom: 4 }]}>Demand Area Heatmap</Text>
          <Text style={[styles.sectionSubtitle, { color: colors.textMuted }]}>
            AI predicted booking hotspots for tomorrow.
          </Text>
        </View>

        <View style={[styles.statsCard, { backgroundColor: colors.cardBg, borderColor: colors.cardBorder, marginBottom: 50 }]}>
          {demandForecast.map((fc, index) => (
            <View key={index} style={styles.forecastRow}>
              <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
                <View style={[styles.statusDot, { backgroundColor: fc.color }]} />
                <Text style={[styles.forecastSector, { color: colors.text }]}>{fc.sector}</Text>
              </View>
              <Text style={[styles.forecastStatus, { color: fc.color }]}>{fc.demand}</Text>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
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
  body: {
    padding: 20
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 15
  },
  sectionSubtitle: {
    fontSize: 12,
    lineHeight: 16
  },
  sectionHeader: {
    marginTop: 25,
    marginBottom: 15
  },
  // Booking Card
  bookingCard: {
    borderRadius: 18,
    borderWidth: 1,
    padding: 18,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2
  },
  cardTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12
  },
  serviceMeta: {
    gap: 4
  },
  serviceTitle: {
    fontSize: 16,
    fontWeight: "bold"
  },
  bkId: {
    fontSize: 12
  },
  statusBadge: {
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 8,
    borderWidth: 1
  },
  statusText: {
    fontSize: 11,
    fontWeight: "bold"
  },
  divider: {
    height: 1,
    backgroundColor: "rgba(100, 116, 139, 0.15)",
    marginBottom: 12
  },
  cardDetails: {
    gap: 8
  },
  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },
  detailLabel: {
    fontSize: 13
  },
  detailValue: {
    fontSize: 13,
    fontWeight: "bold"
  },
  costVal: {
    fontSize: 16,
    fontWeight: "bold"
  },
  // Workload and Forecasting card styles
  statsCard: {
    borderRadius: 18,
    borderWidth: 1,
    padding: 20,
    gap: 15
  },
  utilRow: {
    gap: 8
  },
  utilHeader: {
    flexDirection: "row",
    justifyContent: "space-between"
  },
  utilName: {
    fontSize: 13,
    fontWeight: "bold"
  },
  utilLoad: {
    fontSize: 11,
    fontWeight: "bold"
  },
  progressBarBg: {
    height: 8,
    backgroundColor: "rgba(100, 116, 139, 0.15)",
    borderRadius: 4,
    overflow: "hidden"
  },
  progressBarFill: {
    height: "100%",
    borderRadius: 4
  },
  forecastRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottomWidth: 1,
    borderColor: "rgba(100, 116, 139, 0.1)",
    paddingBottom: 12
  },
  statusDot: {
    width: 10,
    height: 10,
    borderRadius: 5
  },
  forecastSector: {
    fontSize: 14,
    fontWeight: "bold"
  },
  forecastStatus: {
    fontSize: 12,
    fontWeight: "bold"
  }
});
