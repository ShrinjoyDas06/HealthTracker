import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router, useLocalSearchParams } from "expo-router";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Session() {
  const { name, specialty } = useLocalSearchParams();

  return (
    <SafeAreaView style={styles.safeArea}>
      <LinearGradient colors={["#FFF9E6", "#FFE8D6"]} style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color="#5D4037" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Appointment</Text>
          <View style={styles.placeholder} />
        </View>

        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Therapist Info Card */}
          <View style={styles.therapistCard}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>👨‍⚕️</Text>
            </View>
            <View style={styles.therapistInfo}>
              <View style={styles.nameContainer}>
                <Text style={styles.therapistName}>{name || "Kieran Adebayo"}</Text>
                <View style={styles.verifiedBadge}>
                  <Ionicons name="checkmark-circle" size={16} color="#7CB342" />
                </View>
              </View>
              <Text style={styles.therapistTitle}>MD, PsyD</Text>
            </View>
          </View>

          {/* Appointment Details */}
          <View style={styles.detailsCard}>
            <View style={styles.detailRow}>
              <Ionicons name="calendar-outline" size={20} color="#7CB342" />
              <View style={styles.detailContent}>
                <Text style={styles.detailLabel}>Time</Text>
                <Text style={styles.detailValue}>Wed, 14 Sep 2022, 8:00 morning</Text>
              </View>
            </View>

            <View style={styles.divider} />

            <View style={styles.detailRow}>
              <Ionicons name="chatbubble-outline" size={20} color="#7CB342" />
              <View style={styles.detailContent}>
                <Text style={styles.detailLabel}>Your message</Text>
                <Text style={styles.detailValue}>
                  I'd like to discuss about my sleep and anxiety issues. I haven't been able to sleep in about 2 days because I'm so anxious. Please help.
                </Text>
              </View>
            </View>
          </View>

          {/* Action Button */}
          <TouchableOpacity style={styles.sessionButton} activeOpacity={0.8}>
            <Text style={styles.sessionButtonText}>Go to session</Text>
            <Ionicons name="arrow-forward" size={20} color="#FFF" />
          </TouchableOpacity>

          <Text style={styles.roomStatus}>Your room is open</Text>

          {/* Illustration */}
          <View style={styles.illustrationContainer}>
            <View style={styles.landscape}>
              <View style={styles.hillBack} />
              <View style={styles.hillFront} />
              <View style={[styles.tree, styles.treeLeft]} />
              <View style={[styles.tree, styles.treeCenter]} />
              <View style={[styles.tree, styles.treeRight]} />
            </View>
          </View>
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFF9E6",
  },
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: "#5D4037",
  },
  placeholder: {
    width: 40,
  },
  therapistCard: {
    flexDirection: "row",
    backgroundColor: "#FFF",
    marginHorizontal: 20,
    marginTop: 20,
    padding: 20,
    borderRadius: 20,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  avatar: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: "#FFE8D6",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  avatarText: {
    fontSize: 40,
  },
  therapistInfo: {
    flex: 1,
  },
  nameContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  therapistName: {
    fontSize: 20,
    fontWeight: "700",
    color: "#5D4037",
  },
  verifiedBadge: {
    marginTop: 2,
  },
  therapistTitle: {
    fontSize: 14,
    color: "#8D6E63",
    marginTop: 4,
  },
  detailsCard: {
    backgroundColor: "#FFF",
    marginHorizontal: 20,
    marginTop: 20,
    padding: 20,
    borderRadius: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  detailRow: {
    flexDirection: "row",
    gap: 12,
  },
  detailContent: {
    flex: 1,
  },
  detailLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#8D6E63",
    marginBottom: 6,
  },
  detailValue: {
    fontSize: 14,
    color: "#5D4037",
    lineHeight: 20,
  },
  divider: {
    height: 1,
    backgroundColor: "#F5F5F5",
    marginVertical: 16,
  },
  sessionButton: {
    flexDirection: "row",
    backgroundColor: "#558B2F",
    marginHorizontal: 20,
    marginTop: 24,
    paddingVertical: 18,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  sessionButtonText: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "700",
  },
  roomStatus: {
    textAlign: "center",
    color: "#7CB342",
    fontSize: 13,
    marginTop: 12,
    fontWeight: "600",
  },
  illustrationContainer: {
    height: 200,
    marginTop: 30,
    position: "relative",
  },
  landscape: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 150,
  },
  hillBack: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 100,
    backgroundColor: "#C8E6C9",
    borderTopLeftRadius: 100,
    borderTopRightRadius: 100,
  },
  hillFront: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 60,
    backgroundColor: "#DCEDC8",
    borderTopLeftRadius: 80,
    borderTopRightRadius: 80,
  },
  tree: {
    position: "absolute",
    bottom: 50,
    width: 25,
    height: 45,
    backgroundColor: "#558B2F",
    borderRadius: 12,
  },
  treeLeft: {
    left: 50,
  },
  treeCenter: {
    left: "50%",
    marginLeft: -12,
  },
  treeRight: {
    right: 70,
  },
});