import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  Platform,
  Modal
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";

// Theme Configuration
import { ThemeColors } from "../src/services/theme";

export default function HistoryScreen() {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [activeFilter, setActiveFilter] = useState("All"); // All, Completed, Disputed, Rescheduled
  const [selectedBooking, setSelectedBooking] = useState<any>(null);

  const colors = isDarkMode ? ThemeColors.dark : ThemeColors.light;

  // Premium Hackathon Mock Booking History (Fully Localized for Karachi informal economy)
  const historyData = [
    {
      id: "BK-9021",
      service: "AC Repair",
      provider: "Zia AC Solutions",
      location: "Clifton, Karachi",
      status: "Completed",
      date: "May 19, 2026, 10:20 AM",
      cost: "2,350 PKR",
      complexity: "Intermediate",
      rating: 5,
      emoji: "❄️",
      paymentMethod: "QuickFix Wallet",
      breakdown: {
        base: "1,500 PKR",
        distance: "350 PKR",
        complexity: "500 PKR",
        discount: "0 PKR"
      },
      auditLogs: [
        "10:02 AM - Intent AC Repair parsed from Roman Urdu (94% confidence)",
        "10:03 AM - Match found: Zia AC Solutions selected (98% composite score)",
        "10:03 AM - Booking confirmed. Pre-arrival SMS/WhatsApp sent",
        "10:15 AM - Provider en-route (GPS telemetry active)",
        "10:20 AM - Provider arrived at destination sector Clifton",
        "11:05 AM - Job completed. Uploaded checklist evidence",
        "11:06 AM - Digital invoice processed. 5-star customer feedback received"
      ],
      dispute: null
    },
    {
      id: "BK-8842",
      service: "Electrician",
      provider: "Sajid Electrician",
      location: "Gulshan, Karachi",
      status: "Completed",
      date: "May 18, 2026, 02:45 PM",
      cost: "950 PKR",
      complexity: "Basic",
      rating: 4,
      emoji: "⚡",
      paymentMethod: "Cash on Delivery",
      breakdown: {
        base: "700 PKR",
        distance: "250 PKR",
        complexity: "0 PKR",
        discount: "0 PKR"
      },
      auditLogs: [
        "02:30 PM - Intent Electrician parsed (88% confidence)",
        "02:31 PM - Match found: Sajid Electrician selected (92% composite score)",
        "02:31 PM - Booking confirmed & SMS reminders dispatched",
        "02:45 PM - Provider arrived on site (Gulshan)",
        "03:15 PM - Switch board sparks repaired & safety checklist OK",
        "03:17 PM - Cash payment confirmed. 4-star rating submitted"
      ],
      dispute: null
    },
    {
      id: "BK-7619",
      service: "Plumbing Fixes",
      provider: "Irfan Plumber",
      location: "Johar, Karachi",
      status: "Disputed",
      date: "May 15, 2026, 11:30 AM",
      cost: "1,000 PKR",
      complexity: "Basic",
      rating: 2,
      emoji: "🔧",
      paymentMethod: "QuickFix Wallet",
      breakdown: {
        base: "1,000 PKR",
        distance: "400 PKR",
        complexity: "0 PKR",
        discount: "400 PKR (Dispute Refund)"
      },
      auditLogs: [
        "11:05 AM - Intent Plumber parsed (91% confidence)",
        "11:06 AM - Match found: Irfan Plumber selected",
        "11:30 AM - Provider arrived. Repair started on bathroom leak",
        "12:10 PM - Job completed. Invoice of 1,400 PKR generated",
        "12:15 PM - Dispute filed by user: 'Plumber was extremely late by 1 hour'",
        "12:16 PM - Antigravity Dispute Resolution activated",
        "12:16 PM - Verdict: Late arrival validated. Surge/distance fee waived. 400 PKR refunded to Wallet."
      ],
      dispute: {
        reason: "Plumber was late by 1 hour and delayed my schedule.",
        verdict: "Late arrival validated. Surge fees waived.",
        refund: "400 PKR Refunded"
      }
    },
    {
      id: "BK-6411",
      service: "Home Cleaning",
      provider: "Siddique Deep Cleaners",
      location: "DHA, Karachi",
      status: "Completed",
      date: "May 10, 2026, 09:00 AM",
      cost: "3,800 PKR",
      complexity: "Complex",
      rating: 5,
      emoji: "🧹",
      paymentMethod: "QuickFix Wallet",
      breakdown: {
        base: "3,000 PKR",
        distance: "300 PKR",
        complexity: "800 PKR",
        discount: "300 PKR (Loyalty Tier)"
      },
      auditLogs: [
        "08:45 AM - Intent Sofa Wash parsed (96% confidence)",
        "08:47 AM - Match found: Siddique Cleaners selected",
        "09:00 AM - Deep cleaning team arrived at DHA Sector E",
        "12:30 PM - 5-sofa deep wash and vacuum completed successfully",
        "12:32 PM - Payment completed via QuickFix Premium Wallet."
      ],
      dispute: null
    },
    {
      id: "BK-5108",
      service: "AC Repair",
      provider: "Kamran Cooling Tech",
      location: "Nazimabad, Karachi",
      status: "Rescheduled",
      date: "May 08, 2026, 11:00 AM",
      cost: "2,150 PKR",
      complexity: "Intermediate",
      rating: 5,
      emoji: "❄️",
      paymentMethod: "QuickFix Wallet",
      breakdown: {
        base: "1,500 PKR",
        distance: "350 PKR",
        complexity: "300 PKR",
        discount: "0 PKR"
      },
      auditLogs: [
        "11:00 AM - Intent parsed successfully",
        "11:01 AM - Assigned primary provider Zia AC Solutions",
        "11:02 AM - Zia AC reported emergency cancelation",
        "11:02 AM - SLA Auto-Recovery active: Swapped to backup Kamran Cooling Tech",
        "11:15 AM - Backup provider arrived",
        "11:55 AM - Compressor maintenance completed cleanly."
      ],
      dispute: null
    }
  ];

  const filteredData = historyData.filter((item) => {
    if (activeFilter === "All") return true;
    return item.status === activeFilter;
  });

  return (
    <View style={[styles.mainWrapper, { backgroundColor: colors.bg }]}>
      {/* Custom Sleek Header */}
      <View style={[styles.header, { backgroundColor: colors.headerBg, borderColor: colors.border }]}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
          <TouchableOpacity onPress={() => router.push("/")} style={styles.backBtn}>
            <Ionicons name="arrow-back" size={20} color={colors.text} />
          </TouchableOpacity>
          <View>
            <Text style={[styles.headerTitle, { color: colors.text }]}>Booking History</Text>
            <Text style={[styles.headerSubtitle, { color: colors.textMuted }]}>Ecosystem Service Receipts</Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.themeToggle}
          onPress={() => setIsDarkMode(!isDarkMode)}
        >
          <Ionicons name={isDarkMode ? "sunny" : "moon"} size={22} color={colors.text} />
        </TouchableOpacity>
      </View>

      {/* Filter Chips Panel */}
      <View style={styles.filterWrapper}>
        {["All", "Completed", "Disputed", "Rescheduled"].map((filter) => (
          <TouchableOpacity
            key={filter}
            style={[
              styles.filterChip,
              { backgroundColor: colors.cardBg, borderColor: colors.cardBorder },
              activeFilter === filter && [styles.activeFilterChip, { borderColor: colors.primary }]
            ]}
            onPress={() => setActiveFilter(filter)}
          >
            <Text
              style={[
                styles.filterText,
                { color: colors.textMuted },
                activeFilter === filter && { color: colors.primary, fontWeight: "bold" }
              ]}
            >
              {filter}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Booking History List */}
      <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
        {filteredData.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Ionicons name="receipt-outline" size={48} color={colors.textMuted} />
            <Text style={[styles.emptyText, { color: colors.textMuted }]}>No records found matching this status.</Text>
          </View>
        ) : (
          filteredData.map((bk, idx) => (
            <TouchableOpacity
              key={idx}
              style={[
                styles.historyCard,
                { backgroundColor: colors.cardBg, borderColor: colors.cardBorder }
              ]}
              onPress={() => setSelectedBooking(bk)}
            >
              <View style={styles.cardHeader}>
                <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
                  <Text style={{ fontSize: 24 }}>{bk.emoji}</Text>
                  <View>
                    <Text style={[styles.cardTitle, { color: colors.text }]}>{bk.service}</Text>
                    <Text style={[styles.cardProvider, { color: colors.textMuted }]}>{bk.provider}</Text>
                  </View>
                </View>

                <View
                  style={[
                    styles.statusBadge,
                    {
                      backgroundColor: 
                        bk.status === "Completed" ? "rgba(16, 185, 129, 0.15)" : 
                        bk.status === "Disputed" ? "rgba(239, 68, 68, 0.15)" : 
                        "rgba(59, 130, 246, 0.15)",
                      borderColor: 
                        bk.status === "Completed" ? "#10b981" : 
                        bk.status === "Disputed" ? "#ef4444" : 
                        "#3b82f6"
                    }
                  ]}
                >
                  <Text
                    style={[
                      styles.statusText,
                      { 
                        color: 
                          bk.status === "Completed" ? "#34d399" : 
                          bk.status === "Disputed" ? "#f87171" : 
                          "#60a5fa" 
                      }
                    ]}
                  >
                    {bk.status}
                  </Text>
                </View>
              </View>

              <View style={[styles.divider, { backgroundColor: colors.border }]} />

              <View style={styles.cardMeta}>
                <View style={styles.metaRow}>
                  <Text style={[styles.metaLabel, { color: colors.textMuted }]}>Sector/Area:</Text>
                  <Text style={[styles.metaValue, { color: colors.text }]}>{bk.location}</Text>
                </View>
                <View style={styles.metaRow}>
                  <Text style={[styles.metaLabel, { color: colors.textMuted }]}>Date/Time:</Text>
                  <Text style={[styles.metaValue, { color: colors.text }]}>{bk.date}</Text>
                </View>
                <View style={styles.metaRow}>
                  <Text style={[styles.metaLabel, { color: colors.textMuted }]}>Final Cost:</Text>
                  <Text style={[styles.priceText, { color: colors.primary }]}>{bk.cost}</Text>
                </View>
              </View>

              <View style={styles.cardFooter}>
                <Text style={[styles.viewReceiptText, { color: colors.primary }]}>
                  View Audit & Digital Receipt →
                </Text>
              </View>
            </TouchableOpacity>
          ))
        )}
      </ScrollView>

      {/* FULL RECEIPT AND AUDIT LOG DETAIL MODAL */}
      {selectedBooking && (
        <Modal
          visible={true}
          transparent={true}
          animationType="fade"
          onRequestClose={() => setSelectedBooking(null)}
        >
          <View style={styles.modalOverlay}>
            <View style={[styles.modalCard, { backgroundColor: colors.headerBg, borderColor: colors.border }]}>
              {/* Digital Invoice Stamp */}
              <View style={styles.receiptStamp}>
                <Text style={styles.receiptStampText}>VERIFIED INVOICE</Text>
              </View>

              <View style={styles.modalHeader}>
                <Text style={[styles.modalHeading, { color: colors.text }]}>🧾 Digital Receipt ({selectedBooking.id})</Text>
                <TouchableOpacity onPress={() => setSelectedBooking(null)}>
                  <Ionicons name="close" size={24} color={colors.text} />
                </TouchableOpacity>
              </View>

              <ScrollView style={styles.modalScroll} showsVerticalScrollIndicator={false}>
                {/* Meta details */}
                <View style={styles.receiptRow}>
                  <Text style={{ color: colors.textMuted }}>Service Type:</Text>
                  <Text style={{ color: colors.text, fontWeight: "bold" }}>{selectedBooking.service}</Text>
                </View>
                <View style={styles.receiptRow}>
                  <Text style={{ color: colors.textMuted }}>Service Provider:</Text>
                  <Text style={{ color: colors.text, fontWeight: "bold" }}>{selectedBooking.provider}</Text>
                </View>
                <View style={styles.receiptRow}>
                  <Text style={{ color: colors.textMuted }}>Assigned Location:</Text>
                  <Text style={{ color: colors.text, fontWeight: "bold" }}>{selectedBooking.location}</Text>
                </View>
                <View style={styles.receiptRow}>
                  <Text style={{ color: colors.textMuted }}>Complexity Level:</Text>
                  <Text style={{ color: colors.text, fontWeight: "bold" }}>{selectedBooking.complexity}</Text>
                </View>
                <View style={styles.receiptRow}>
                  <Text style={{ color: colors.textMuted }}>Method of Payment:</Text>
                  <Text style={{ color: colors.text, fontWeight: "bold" }}>{selectedBooking.paymentMethod}</Text>
                </View>

                <View style={[styles.dottedLine, { borderColor: colors.border }]} />

                {/* Price Breakdown */}
                <Text style={[styles.breakdownHeading, { color: colors.text }]}>Cost Itemization</Text>
                <View style={styles.receiptRow}>
                  <Text style={{ color: colors.textMuted }}>Base Service Fare:</Text>
                  <Text style={{ color: colors.text }}>{selectedBooking.breakdown.base}</Text>
                </View>
                <View style={styles.receiptRow}>
                  <Text style={{ color: colors.textMuted }}>Travel & Distance Fee:</Text>
                  <Text style={{ color: colors.text }}>+{selectedBooking.breakdown.distance}</Text>
                </View>
                {selectedBooking.breakdown.complexity !== "0 PKR" && (
                  <View style={styles.receiptRow}>
                    <Text style={{ color: colors.textMuted }}>Complexity Fee:</Text>
                    <Text style={{ color: colors.text }}>+{selectedBooking.breakdown.complexity}</Text>
                  </View>
                )}
                {selectedBooking.breakdown.discount !== "0 PKR" && (
                  <View style={styles.receiptRow}>
                    <Text style={{ color: colors.textMuted }}>Rebates / Adjustments:</Text>
                    <Text style={{ color: "#ef4444" }}>-{selectedBooking.breakdown.discount}</Text>
                  </View>
                )}

                <View style={[styles.dottedLine, { borderColor: colors.border }]} />

                <View style={styles.receiptTotalRow}>
                  <Text style={{ color: colors.text, fontWeight: "bold", fontSize: 16 }}>Final Fare Charged:</Text>
                  <Text style={{ color: colors.primary, fontWeight: "bold", fontSize: 18 }}>{selectedBooking.cost}</Text>
                </View>

                {/* Rating Display */}
                {selectedBooking.rating > 0 && (
                  <View style={styles.ratingRow}>
                    <Text style={{ color: colors.textMuted, fontSize: 13 }}>Submitted Rating:</Text>
                    <View style={{ flexDirection: "row", gap: 3 }}>
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Ionicons
                          key={star}
                          name={star <= selectedBooking.rating ? "star" : "star-outline"}
                          size={18}
                          color={star <= selectedBooking.rating ? "#f59e0b" : colors.textMuted}
                        />
                      ))}
                    </View>
                  </View>
                )}

                {/* Dispute resolution details */}
                {selectedBooking.dispute && (
                  <View style={[styles.disputeBox, { backgroundColor: colors.bg, borderColor: "#d97706" }]}>
                    <Text style={styles.disputeBoxHeader}>⚖️ Antigravity AI Dispute Resolution</Text>
                    <Text style={[styles.disputeBoxText, { color: colors.text }]}>
                      User dispute: "{selectedBooking.dispute.reason}"
                    </Text>
                    <Text style={[styles.disputeBoxVerdict, { color: "#fbbf24" }]}>
                      Verdict: {selectedBooking.dispute.verdict}
                    </Text>
                    <Text style={{ color: "#34d399", fontSize: 12, fontWeight: "bold", marginTop: 4 }}>
                      Credit: {selectedBooking.dispute.refund}
                    </Text>
                  </View>
                )}

                <View style={[styles.dottedLine, { borderColor: colors.border }]} />

                {/* System Audit Trails (Mandatory requirement show of) */}
                <Text style={[styles.breakdownHeading, { color: colors.text }]}>🤖 Agentic Decision Trace Audits</Text>
                <View style={[styles.auditContainer, { backgroundColor: colors.bg, borderColor: colors.border }]}>
                  {selectedBooking.auditLogs.map((log: string, lIdx: number) => (
                    <View key={lIdx} style={styles.auditLogLine}>
                      <View style={[styles.bulletPoint, { backgroundColor: colors.primary }]} />
                      <Text style={[styles.auditLogText, { color: colors.text }]}>{log}</Text>
                    </View>
                  ))}
                </View>
              </ScrollView>

              <TouchableOpacity
                style={[styles.closeBtn, { backgroundColor: colors.primary }]}
                onPress={() => setSelectedBooking(null)}
              >
                <Text style={styles.closeBtnText}>Close Receipt</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      )}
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
  themeToggle: {
    padding: 8,
    borderRadius: 10,
    backgroundColor: "rgba(100, 116, 139, 0.15)"
  },
  filterWrapper: {
    flexDirection: "row",
    paddingHorizontal: 20,
    paddingVertical: 15,
    gap: 10
  },
  filterChip: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 12,
    borderWidth: 1
  },
  activeFilterChip: {
    backgroundColor: "rgba(108, 99, 255, 0.08)"
  },
  filterText: {
    fontSize: 13
  },
  container: {
    flex: 1,
    paddingHorizontal: 20
  },
  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 80,
    gap: 10
  },
  emptyText: {
    fontSize: 14,
    fontWeight: "bold"
  },
  // History Item Card
  historyCard: {
    borderRadius: 20,
    borderWidth: 1,
    padding: 18,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "bold"
  },
  cardProvider: {
    fontSize: 12,
    marginTop: 2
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
    marginVertical: 12
  },
  cardMeta: {
    gap: 6
  },
  metaRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },
  metaLabel: {
    fontSize: 13
  },
  metaValue: {
    fontSize: 13,
    fontWeight: "bold"
  },
  priceText: {
    fontSize: 15,
    fontWeight: "bold"
  },
  cardFooter: {
    marginTop: 12,
    alignItems: "flex-end"
  },
  viewReceiptText: {
    fontSize: 12,
    fontWeight: "bold"
  },
  // Modal Overlay
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(11, 16, 32, 0.85)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20
  },
  modalCard: {
    width: "100%",
    maxHeight: "85%",
    borderRadius: 24,
    borderWidth: 2,
    padding: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20
  },
  modalHeading: {
    fontSize: 18,
    fontWeight: "bold"
  },
  modalScroll: {
    flex: 1,
    width: "100%"
  },
  receiptStamp: {
    position: "absolute",
    right: 20,
    top: 50,
    borderWidth: 2,
    borderColor: "#10b981",
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 6,
    transform: [{ rotate: "15deg" }],
    opacity: 0.35,
    zIndex: 10
  },
  receiptStampText: {
    color: "#10b981",
    fontSize: 10,
    fontWeight: "bold",
    letterSpacing: 0.5
  },
  receiptRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 4
  },
  dottedLine: {
    borderWidth: 1,
    borderStyle: "dashed",
    marginVertical: 15,
    opacity: 0.3
  },
  breakdownHeading: {
    fontWeight: "bold",
    fontSize: 13,
    marginBottom: 10,
    textTransform: "uppercase",
    letterSpacing: 0.5
  },
  receiptTotalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10
  },
  ratingRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 5
  },
  disputeBox: {
    marginTop: 15,
    borderWidth: 1,
    padding: 12,
    borderRadius: 12,
    gap: 4
  },
  disputeBoxHeader: {
    color: "#d97706",
    fontSize: 12,
    fontWeight: "bold"
  },
  disputeBoxText: {
    fontSize: 12,
    fontStyle: "italic"
  },
  disputeBoxVerdict: {
    fontSize: 12,
    fontWeight: "bold"
  },
  auditContainer: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    gap: 8
  },
  auditLogLine: {
    flexDirection: "row",
    gap: 8
  },
  bulletPoint: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginTop: 5
  },
  auditLogText: {
    fontSize: 11,
    flex: 1,
    lineHeight: 15
  },
  closeBtn: {
    padding: 14,
    borderRadius: 14,
    marginTop: 20,
    alignItems: "center"
  },
  closeBtnText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 15
  }
});
