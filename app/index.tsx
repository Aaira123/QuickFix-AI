// import React, { useState, useEffect } from "react";
// import { StyleSheet, Text, TouchableOpacity, View, Platform, Image, ScrollView } from "react-native";
// import { router } from "expo-router";
// import { Ionicons } from "@expo/vector-icons";

// // Global Theme & settings system
// import { ThemeColors } from "../src/services/theme";
// import { useSettings } from "../src/services/settingsStore";

// export default function HomeScreen() {
//   const [settings, updateSettings] = useSettings();
//   const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  
//   const colors = settings.isDarkMode ? ThemeColors.dark : ThemeColors.light;

//   const translations = {
//     english: {
//       subtitle: "The Intelligent Agentic Service Orchestrator for Informal Economy",
//       btn1: "AI Assistant Portal",
//       btn2: "Manual Booking",
//       btn3: "Service Dashboard",
//       btn4: "Provider Partner Portal 🤝",
//       btn5: "Booking History & Invoices",
//       langSelect: "Select App Language:"
//     },
//     romanUrdu: {
//       subtitle: "Informal Service Economy Ke Liye Intelligent Agentic AI Assistant",
//       btn1: "AI Assistant Se Baat Karein",
//       btn2: "Khud Book Karein",
//       btn3: "Service Dashboard",
//       btn4: "Provider Partner Portal 🤝",
//       btn5: "Purani Bookings & Raseedein",
//       langSelect: "App Ki Zabaan Chunein:"
//     },
//     urdu: {
//       subtitle: "غیر رسمی سروس معیشت کے لیے ذہین ایجنٹک اے آئی اسسٹنٹ",
//       btn1: "اے آئی اسسٹنٹ پورٹل",
//       btn2: "دستی بکنگ",
//       btn3: "سروس ڈیش بورڈ",
//       btn4: "پرووائیڈر پارٹنر پورٹل 🤝",
//       btn5: "بکنگ کی ہسٹری اور رسیدیں",
//       langSelect: "ایپ کی زبان منتخب کریں:"
//     },
//     punjabi: {
//       subtitle: "کم کاج تے سروسز لئی سیانا ایجنٹک اے آئی اسسٹنٹ",
//       btn1: "اے آئی اسسٹنٹ نال گل کرو",
//       btn2: "ہتھیں بکنگ کرو",
//       btn3: "سروسز ڈیش بورڈ",
//       btn4: "پرووائیڈر پارٹنر پورٹل 🤝",
//       btn5: "پرانی بکنگاں تے رسیداں",
//       langSelect: "ایپ دی زبان چنو:"
//     },
//     pashto: {
//       subtitle: "د غیر رسمي خدماتو اقتصاد لپاره هوښیار ایجنټک AI مرستیال",
//       btn1: "AI مرستیال سره خبرې کول",
//       btn2: "لاسي بکینګ",
//       btn3: "د خدماتو ډشبورډ",
//       btn4: "د خدمت کونکي پورٹل 🤝",
//       btn5: "د بکینګ تاریخ او رسیدونه",
//       langSelect: "د اپلیکیشن ژبه غوره کړئ:"
//     },
//     sindhi: {
//       subtitle: "غير رسمي خدمتن جي معيشت لاءِ ذھين ايجنٽڪ اي آءِ مددگار",
//       btn1: "اي آءِ مددگار پورٽل",
//       btn2: "دستي بوڪنگ",
//       btn3: "سروس ڊيش بورڊ",
//       btn4: "پرووائيڊر پارٽنر پورٽل 🤝",
//       btn5: "بوڪنگ جي تاريخ ۽ رسيدون",
//       langSelect: "ايپ جي ٻولي چونڊيو:"
//     }
//   };� پورټل 🤝",
//       langSelect: "د اپلیکیشن ژبه غوره کړئ:"
//     },
//     sindhi: {
//       subtitle: "غير رسمي خدمتن جي معيشت لاءِ ذھين ايجنٽڪ اي آءِ مددگار",
//       btn1: "اي آءِ مددگار پورٽل",
//       btn2: "دستي بوڪنگ",
//       btn3: "سروس ڊيش بورڊ",
//       btn4: "پرووائيڊر پارٽنر پورٽل 🤝",
//       langSelect: "ايپ جي ٻولي چونڊيو:"
//     }
//   };

//   const current = (translations as any)[settings.selectedLanguage || "english"];

//   const languages = [
//     { id: "english", flag: "🇬🇧", name: "English" },
//     { id: "romanUrdu", flag: "🇵🇰", name: "Roman Urdu" },
//     { id: "urdu", flag: "✍️", name: "اردو (Urdu)" },
//     { id: "punjabi", flag: "🫓", name: "پنجابی (Punjabi)" },
//     { id: "pashto", flag: "⛰️", name: "پشتو (Pashto)" },
//     { id: "sindhi", flag: "🌊", name: "سنڌي (Sindhi)" }
//   ];

//   return (
//     <View style={[styles.container, { backgroundColor: colors.bg }]}>
//       {/* Top Header with Visibility / Settings */}
//       <View style={styles.topBar}>
//         <View style={styles.headerTitleBox}>
//           <Text style={[styles.miniTitle, { color: colors.text }]}>QuickFix <Text style={{ color: colors.primary }}>AI</Text></Text>
//         </View>
        
//         <View style={styles.topActions}>
//           {/* 1 Language Option Button */}
//           <TouchableOpacity
//             style={[styles.langBtn, { backgroundColor: colors.cardBg, borderColor: colors.cardBorder }]}
//             onPress={() => setIsDropdownOpen(!isDropdownOpen)}
//           >
//             <Ionicons name="globe-outline" size={18} color={colors.primary} />
//             <Text style={[styles.langBtnText, { color: colors.text }]}>
//               {languages.find(l => l.id === settings.selectedLanguage)?.name || "English"}
//             </Text>
//             <Ionicons name={isDropdownOpen ? "chevron-up" : "chevron-down"} size={14} color={colors.textMuted} />
//           </TouchableOpacity>

//           {/* Theme Toggle Button */}
//           <TouchableOpacity
//             style={[styles.themeBtn, { backgroundColor: colors.cardBg, borderColor: colors.cardBorder }]}
//             onPress={() => updateSettings({ isDarkMode: !settings.isDarkMode })}
//           >
//             <Ionicons name={settings.isDarkMode ? "sunny" : "moon"} size={20} color={colors.text} />
//           </TouchableOpacity>

//           {/* Settings Screen Button */}
//           <TouchableOpacity
//             style={[styles.themeBtn, { backgroundColor: colors.cardBg, borderColor: colors.cardBorder }]}
//             onPress={() => router.push("/settings")}
//           >
//             <Ionicons name="settings-outline" size={20} color={colors.text} />
//           </TouchableOpacity>
//         </View>
//       </View>

//       <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
//         <View style={styles.content}>
//           <Text style={[styles.logo, { color: colors.text }]}>
//             QuickFix <Text style={{ color: colors.primary }}>AI</Text>
//           </Text>

//           <Text style={[styles.subtitle, { color: colors.textMuted }]}>
//             {current.subtitle}
//           </Text>

//           {/* Premium Glassmorphic Glowing Robot Avatar Container */}
//           <View style={[styles.robotContainer, { borderColor: colors.primary, shadowColor: colors.primary }]}>
//             <Image
//               source={require("../assets/images/robot_avatar.png")}
//               style={styles.robotImage}
//               resizeMode="cover"
//             />
//           </View>

//           {/* Primary Action Button: AI Assistant screen */}
//           <TouchableOpacity
//             style={[styles.button, { backgroundColor: colors.primary }]}
//             onPress={() => router.push({ pathname: "/ai", params: { lang: settings.selectedLanguage } })}
//           >
//             <Ionicons name="chatbubbles" size={20} color="white" style={{ marginRight: 8 }} />
//             <Text style={styles.buttonText}>{current.btn1}</Text>
//           </TouchableOpacity>

//           {/* Secondary Action Button: Book service directly */}
//           <TouchableOpacity
//             style={[styles.secondaryButton, { borderColor: colors.primary }]}
//             onPress={() => router.push("/booking")}
//           >
//             <Ionicons name="construct" size={20} color={colors.primary} style={{ marginRight: 8 }} />
//             <Text style={[styles.secondaryText, { color: colors.primary }]}>{current.btn2}</Text>
//           </TouchableOpacity>

//           {/* Tertiary Action Button: Provider Partner Portal */}
//           <TouchableOpacity
//             style={[styles.providerButton, { backgroundColor: "rgba(16, 185, 129, 0.15)", borderColor: "#10b981" }]}
//             onPress={() => router.push("/provider_hub")}
//           >
//             <Ionicons name="people" size={20} color="#10b981" style={{ marginRight: 8 }} />
//             <Text style={[styles.providerText, { color: "#10b981" }]}>{current.btn4}</Text>
//           </TouchableOpacity>

//           {/* Quaternary Action Button: View Dashboard */}
//           <TouchableOpacity
//             style={[styles.tertiaryButton, { backgroundColor: colors.cardBg, borderColor: colors.cardBorder }]}
//             onPress={() => router.push("/dashboard")}
//           >
//             <Ionicons name="grid-outline" size={18} color={colors.text} style={{ marginRight: 8 }} />
//             <Text style={[styles.tertiaryText, { color: colors.text }]}>{current.btn3}</Text>
//           </TouchableOpacity>
//         </View>
//       </ScrollView>

//       {/* Floating Dropdown Overlay */}
//       {isDropdownOpen && (
//         <TouchableOpacity
//           style={styles.overlayCloseArea}
//           activeOpacity={1}
//           onPress={() => setIsDropdownOpen(false)}
//         >
//           <View style={[
//             styles.floatingDropdown,
//             { backgroundColor: colors.cardBg, borderColor: colors.primary, shadowColor: colors.primary }
//           ]}>
//             {languages.map((lang) => (
//               <TouchableOpacity
//                 key={lang.id}
//                 style={[
//                   styles.dropdownItem,
//                   settings.selectedLanguage === lang.id && { backgroundColor: "rgba(108, 99, 255, 0.12)" }
//                 ]}
//                 onPress={() => {
//                   updateSettings({ selectedLanguage: lang.id });
//                   setIsDropdownOpen(false);
//                 }}
//               >
//                 <Text style={styles.langFlag}>{lang.flag}</Text>
//                 <Text style={[
//                   styles.langText, 
//                   { color: colors.text },
//                   settings.selectedLanguage === lang.id && { color: colors.primary, fontWeight: "bold" }
//                 ]}>
//                   {lang.name}
//                 </Text>
//                 {settings.selectedLanguage === lang.id && (
//                   <Ionicons name="checkmark" size={18} color={colors.primary} style={styles.checkIcon} />
//                 )}
//               </TouchableOpacity>
//             ))}
//           </View>
//         </TouchableOpacity>
//       )}
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },
//   topBar: {
//     height: Platform.OS === "ios" ? 110 : 80,
//     paddingTop: Platform.OS === "ios" ? 50 : 25,
//     paddingHorizontal: 25,
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//     zIndex: 10
//   },
//   headerTitleBox: {
//     flexDirection: "row",
//     alignItems: "center"
//   },
//   miniTitle: {
//     fontSize: 18,
//     fontWeight: "bold"
//   },
//   topActions: {
//     flexDirection: "row",
//     alignItems: "center",
//     gap: 8,
//   },
//   langBtn: {
//     flexDirection: "row",
//     alignItems: "center",
//     paddingVertical: 8,
//     paddingHorizontal: 12,
//     borderRadius: 12,
//     borderWidth: 1,
//     gap: 6,
//   },
//   langBtnText: {
//     fontSize: 14,
//     fontWeight: "600",
//   },
//   themeBtn: {
//     padding: 10,
//     borderRadius: 12,
//     borderWidth: 1,
//   },
//   scrollContent: {
//     paddingBottom: 50,
//   },
//   content: {
//     alignItems: "center",
//     justifyContent: "center",
//     paddingHorizontal: 25,
//   },
//   logo: {
//     fontSize: 42,
//     fontWeight: "bold",
//     marginBottom: 8,
//     letterSpacing: 0.5,
//     textAlign: "center"
//   },
//   subtitle: {
//     fontSize: 14,
//     textAlign: "center",
//     marginBottom: 20,
//     lineHeight: 20,
//     paddingHorizontal: 15
//   },
//   robotContainer: {
//     width: 200,
//     height: 200,
//     borderRadius: 100,
//     borderWidth: 3,
//     backgroundColor: "rgba(30, 41, 59, 0.4)",
//     justifyContent: "center",
//     alignItems: "center",
//     overflow: "hidden",
//     marginVertical: 15,
//     shadowOffset: { width: 0, height: 10 },
//     shadowOpacity: 0.35,
//     shadowRadius: 15,
//     elevation: 8,
//   },
//   robotImage: {
//     width: "100%",
//     height: "100%",
//   },
//   overlayCloseArea: {
//     position: "absolute",
//     top: 0,
//     left: 0,
//     right: 0,
//     bottom: 0,
//     zIndex: 999,
//   },
//   floatingDropdown: {
//     position: "absolute",
//     top: Platform.OS === "ios" ? 110 : 80,
//     right: 25,
//     width: 200,
//     borderRadius: 16,
//     borderWidth: 1.5,
//     overflow: "hidden",
//     shadowOffset: { width: 0, height: 10 },
//     shadowOpacity: 0.25,
//     shadowRadius: 15,
//     elevation: 10,
//   },
//   dropdownItem: {
//     flexDirection: "row",
//     alignItems: "center",
//     paddingVertical: 14,
//     paddingHorizontal: 18,
//     gap: 12,
//     borderBottomWidth: StyleSheet.hairlineWidth,
//     borderBottomColor: "rgba(148, 163, 184, 0.1)"
//   },
//   langFlag: {
//     fontSize: 20
//   },
//   langText: {
//     fontSize: 15,
//   },
//   checkIcon: {
//     marginLeft: "auto"
//   },
//   button: {
//     width: "100%",
//     padding: 18,
//     borderRadius: 18,
//     marginTop: 25,
//     marginBottom: 15,
//     flexDirection: "row",
//     alignItems: "center",
//     justifyContent: "center",
//     shadowColor: "#000",
//     shadowOffset: { width: 0, height: 4 },
//     shadowOpacity: 0.15,
//     shadowRadius: 6,
//     elevation: 3
//   },
//   buttonText: {
//     color: "white",
//     fontSize: 18,
//     fontWeight: "bold",
//   },
//   secondaryButton: {
//     borderWidth: 2.5,
//     width: "100%",
//     padding: 16,
//     borderRadius: 18,
//     marginBottom: 15,
//     flexDirection: "row",
//     alignItems: "center",
//     justifyContent: "center"
//   },
//   secondaryText: {
//     fontWeight: "bold",
//     fontSize: 17,
//   },
//   providerButton: {
//     borderWidth: 2,
//     width: "100%",
//     padding: 16,
//     borderRadius: 18,
//     marginBottom: 15,
//     flexDirection: "row",
//     alignItems: "center",
//     justifyContent: "center"
//   },
//   providerText: {
//     fontWeight: "bold",
//     fontSize: 17,
//   },
//   tertiaryButton: {
//     flexDirection: "row",
//     alignItems: "center",
//     justifyContent: "center",
//     borderWidth: 1,
//     width: "100%",
//     padding: 15,
//     borderRadius: 15
//   },
//   tertiaryText: {
//     fontWeight: "bold",
//     fontSize: 15
//   }
// });
import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Platform,
  Image,
  ScrollView,
} from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

// Global Theme & settings system
import { ThemeColors } from "../src/services/theme";
import { useSettings } from "../src/services/settingsStore";

export default function HomeScreen() {
  const [settings, updateSettings] = useSettings();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const colors = settings.isDarkMode
    ? ThemeColors.dark
    : ThemeColors.light;

  const translations = {
    english: {
      subtitle:
        "The Intelligent Agentic Service Orchestrator for Informal Economy",
      btn1: "AI Assistant Portal",
      btn2: "Manual Booking",
      btn3: "Service Dashboard",
      btn4: "Provider Partner Portal 🤝",
      btn5: "Booking History & Invoices",
      langSelect: "Select App Language:",
    },

    romanUrdu: {
      subtitle:
        "Informal Service Economy Ke Liye Intelligent Agentic AI Assistant",
      btn1: "AI Assistant Se Baat Karein",
      btn2: "Khud Book Karein",
      btn3: "Service Dashboard",
      btn4: "Provider Partner Portal 🤝",
      btn5: "Purani Bookings & Raseedein",
      langSelect: "App Ki Zabaan Chunein:",
    },

    urdu: {
      subtitle:
        "غیر رسمی سروس معیشت کے لیے ذہین ایجنٹک اے آئی اسسٹنٹ",
      btn1: "اے آئی اسسٹنٹ پورٹل",
      btn2: "دستی بکنگ",
      btn3: "سروس ڈیش بورڈ",
      btn4: "پرووائیڈر پارٹنر پورٹل 🤝",
      btn5: "بکنگ کی ہسٹری اور رسیدیں",
      langSelect: "ایپ کی زبان منتخب کریں:",
    },

    punjabi: {
      subtitle:
        "کم کاج تے سروسز لئی سیانا ایجنٹک اے آئی اسسٹنٹ",
      btn1: "اے آئی اسسٹنٹ نال گل کرو",
      btn2: "ہتھیں بکنگ کرو",
      btn3: "سروسز ڈیش بورڈ",
      btn4: "پرووائیڈر پارٹنر پورٹل 🤝",
      btn5: "پرانی بکنگاں تے رسیداں",
      langSelect: "ایپ دی زبان چنو:",
    },

    pashto: {
      subtitle:
        "د غیر رسمي خدماتو اقتصاد لپاره هوښیار ایجنټک AI مرستیال",
      btn1: "AI مرستیال سره خبرې کول",
      btn2: "لاسي بکینګ",
      btn3: "د خدماتو ډشبورډ",
      btn4: "د خدمت کونکي پورٹل 🤝",
      btn5: "د بکینګ تاریخ او رسیدونه",
      langSelect: "د اپلیکیشن ژبه غوره کړئ:",
    },

    sindhi: {
      subtitle:
        "غير رسمي خدمتن جي معيشت لاءِ ذھين ايجنٽڪ اي آءِ مددگار",
      btn1: "اي آءِ مددگار پورٽل",
      btn2: "دستي بوڪنگ",
      btn3: "سروس ڊيش بورڊ",
      btn4: "پرووائيڊر پارٽنر پورٽل 🤝",
      btn5: "بوڪنگ جي تاريخ ۽ رسيدون",
      langSelect: "ايپ جي ٻولي چونڊيو:",
    },
  };

  const current =
    (translations as any)[settings.selectedLanguage || "english"];

  const languages = [
    { id: "english", flag: "🇬🇧", name: "English" },
    { id: "romanUrdu", flag: "🇵🇰", name: "Roman Urdu" },
    { id: "urdu", flag: "✍️", name: "اردو (Urdu)" },
    { id: "punjabi", flag: "🫓", name: "پنجابی (Punjabi)" },
    { id: "pashto", flag: "⛰️", name: "پشتو (Pashto)" },
    { id: "sindhi", flag: "🌊", name: "سنڌي (Sindhi)" },
  ];

  return (
    <View
      style={[styles.container, { backgroundColor: colors.bg }]}
    >
      {/* Top Header */}
      <View style={styles.topBar}>
        <View style={styles.headerTitleBox}>
          <Text
            style={[styles.miniTitle, { color: colors.text }]}
          >
            QuickFix{" "}
            <Text style={{ color: colors.primary }}>AI</Text>
          </Text>
        </View>

        <View style={styles.topActions}>
          {/* Language Button */}
          <TouchableOpacity
            style={[
              styles.langBtn,
              {
                backgroundColor: colors.cardBg,
                borderColor: colors.cardBorder,
              },
            ]}
            onPress={() =>
              setIsDropdownOpen(!isDropdownOpen)
            }
          >
            <Ionicons
              name="globe-outline"
              size={18}
              color={colors.primary}
            />

            <Text
              style={[
                styles.langBtnText,
                { color: colors.text },
              ]}
            >
              {languages.find(
                (l) => l.id === settings.selectedLanguage
              )?.name || "English"}
            </Text>

            <Ionicons
              name={
                isDropdownOpen
                  ? "chevron-up"
                  : "chevron-down"
              }
              size={14}
              color={colors.textMuted}
            />
          </TouchableOpacity>

          {/* Theme Toggle */}
          <TouchableOpacity
            style={[
              styles.themeBtn,
              {
                backgroundColor: colors.cardBg,
                borderColor: colors.cardBorder,
              },
            ]}
            onPress={() =>
              updateSettings({
                isDarkMode: !settings.isDarkMode,
              })
            }
          >
            <Ionicons
              name={
                settings.isDarkMode ? "sunny" : "moon"
              }
              size={20}
              color={colors.text}
            />
          </TouchableOpacity>

          {/* Settings Button */}
          <TouchableOpacity
            style={[
              styles.themeBtn,
              {
                backgroundColor: colors.cardBg,
                borderColor: colors.cardBorder,
              },
            ]}
            onPress={() => router.push("/settings")}
          >
            <Ionicons
              name="settings-outline"
              size={20}
              color={colors.text}
            />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.content}>
          <Text
            style={[styles.logo, { color: colors.text }]}
          >
            QuickFix{" "}
            <Text style={{ color: colors.primary }}>AI</Text>
          </Text>

          <Text
            style={[
              styles.subtitle,
              { color: colors.textMuted },
            ]}
          >
            {current.subtitle}
          </Text>

          {/* Robot Image */}
          <View
            style={[
              styles.robotContainer,
              {
                borderColor: colors.primary,
                shadowColor: colors.primary,
              },
            ]}
          >
            <Image
              source={require("../assets/images/robot_avatar.png")}
              style={styles.robotImage}
              resizeMode="cover"
            />
          </View>

          {/* AI Button */}
          <TouchableOpacity
            style={[
              styles.button,
              { backgroundColor: colors.primary },
            ]}
            onPress={() =>
              router.push({
                pathname: "/ai",
                params: {
                  lang: settings.selectedLanguage,
                },
              })
            }
          >
            <Ionicons
              name="chatbubbles"
              size={20}
              color="white"
              style={{ marginRight: 8 }}
            />

            <Text style={styles.buttonText}>
              {current.btn1}
            </Text>
          </TouchableOpacity>

          {/* Booking Button */}
          <TouchableOpacity
            style={[
              styles.secondaryButton,
              { borderColor: colors.primary },
            ]}
            onPress={() => router.push("/booking")}
          >
            <Ionicons
              name="construct"
              size={20}
              color={colors.primary}
              style={{ marginRight: 8 }}
            />

            <Text
              style={[
                styles.secondaryText,
                { color: colors.primary },
              ]}
            >
              {current.btn2}
            </Text>
          </TouchableOpacity>

          {/* Provider Button */}
          <TouchableOpacity
            style={[
              styles.providerButton,
              {
                backgroundColor:
                  "rgba(16, 185, 129, 0.15)",
                borderColor: "#10b981",
              },
            ]}
            onPress={() =>
              router.push("/provider_hub")
            }
          >
            <Ionicons
              name="people"
              size={20}
              color="#10b981"
              style={{ marginRight: 8 }}
            />

            <Text
              style={[
                styles.providerText,
                { color: "#10b981" },
              ]}
            >
              {current.btn4}
            </Text>
          </TouchableOpacity>

          {/* Dashboard */}
          <TouchableOpacity
            style={[
              styles.tertiaryButton,
              {
                backgroundColor: colors.cardBg,
                borderColor: colors.cardBorder,
              },
            ]}
            onPress={() => router.push("/dashboard")}
          >
            <Ionicons
              name="grid-outline"
              size={18}
              color={colors.text}
              style={{ marginRight: 8 }}
            />

            <Text
              style={[
                styles.tertiaryText,
                { color: colors.text },
              ]}
            >
              {current.btn3}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Dropdown */}
      {isDropdownOpen && (
        <TouchableOpacity
          style={styles.overlayCloseArea}
          activeOpacity={1}
          onPress={() => setIsDropdownOpen(false)}
        >
          <View
            style={[
              styles.floatingDropdown,
              {
                backgroundColor: colors.cardBg,
                borderColor: colors.primary,
                shadowColor: colors.primary,
              },
            ]}
          >
            {languages.map((lang) => (
              <TouchableOpacity
                key={lang.id}
                style={[
                  styles.dropdownItem,
                  settings.selectedLanguage ===
                    lang.id && {
                    backgroundColor:
                      "rgba(108, 99, 255, 0.12)",
                  },
                ]}
                onPress={() => {
                  updateSettings({
                    selectedLanguage: lang.id,
                  });

                  setIsDropdownOpen(false);
                }}
              >
                <Text style={styles.langFlag}>
                  {lang.flag}
                </Text>

                <Text
                  style={[
                    styles.langText,
                    { color: colors.text },

                    settings.selectedLanguage ===
                      lang.id && {
                      color: colors.primary,
                      fontWeight: "bold",
                    },
                  ]}
                >
                  {lang.name}
                </Text>

                {settings.selectedLanguage ===
                  lang.id && (
                  <Ionicons
                    name="checkmark"
                    size={18}
                    color={colors.primary}
                    style={styles.checkIcon}
                  />
                )}
              </TouchableOpacity>
            ))}
          </View>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  topBar: {
    height: Platform.OS === "ios" ? 110 : 80,
    paddingTop: Platform.OS === "ios" ? 50 : 25,
    paddingHorizontal: 25,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    zIndex: 10,
  },

  headerTitleBox: {
    flexDirection: "row",
    alignItems: "center",
  },

  miniTitle: {
    fontSize: 18,
    fontWeight: "bold",
  },

  topActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  langBtn: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 12,
    borderWidth: 1,
    gap: 6,
  },

  langBtnText: {
    fontSize: 14,
    fontWeight: "600",
  },

  themeBtn: {
    padding: 10,
    borderRadius: 12,
    borderWidth: 1,
  },

  scrollContent: {
    paddingBottom: 50,
  },

  content: {
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 25,
  },

  logo: {
    fontSize: 42,
    fontWeight: "bold",
    marginBottom: 8,
    letterSpacing: 0.5,
    textAlign: "center",
  },

  subtitle: {
    fontSize: 14,
    textAlign: "center",
    marginBottom: 20,
    lineHeight: 20,
    paddingHorizontal: 15,
  },

  robotContainer: {
    width: 200,
    height: 200,
    borderRadius: 100,
    borderWidth: 3,
    backgroundColor: "rgba(30, 41, 59, 0.4)",
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
    marginVertical: 15,
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.35,
    shadowRadius: 15,
    elevation: 8,
  },

  robotImage: {
    width: "100%",
    height: "100%",
  },

  overlayCloseArea: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 999,
  },

  floatingDropdown: {
    position: "absolute",
    top: Platform.OS === "ios" ? 110 : 80,
    right: 25,
    width: 200,
    borderRadius: 16,
    borderWidth: 1.5,
    overflow: "hidden",
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.25,
    shadowRadius: 15,
    elevation: 10,
  },

  dropdownItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    paddingHorizontal: 18,
    gap: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor:
      "rgba(148, 163, 184, 0.1)",
  },

  langFlag: {
    fontSize: 20,
  },

  langText: {
    fontSize: 15,
  },

  checkIcon: {
    marginLeft: "auto",
  },

  button: {
    width: "100%",
    padding: 18,
    borderRadius: 18,
    marginTop: 25,
    marginBottom: 15,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 3,
  },

  buttonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },

  secondaryButton: {
    borderWidth: 2.5,
    width: "100%",
    padding: 16,
    borderRadius: 18,
    marginBottom: 15,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },

  secondaryText: {
    fontWeight: "bold",
    fontSize: 17,
  },

  providerButton: {
    borderWidth: 2,
    width: "100%",
    padding: 16,
    borderRadius: 18,
    marginBottom: 15,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },

  providerText: {
    fontWeight: "bold",
    fontSize: 17,
  },

  tertiaryButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    width: "100%",
    padding: 15,
    borderRadius: 15,
  },

  tertiaryText: {
    fontWeight: "bold",
    fontSize: 15,
  },
});