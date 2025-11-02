import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Appointments() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <LinearGradient colors={["#E8F5E9", "#C8E6C9"]} style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Your Appointments</Text>
        </View>

        {/* Illustration */}
        <View style={styles.illustrationContainer}>
          <View style={styles.landscape}>
            <View style={styles.hillBack} />
            <View style={styles.hillFront} />
            <View style={[styles.tree, styles.treeLeft]} />
            <View style={[styles.tree, styles.treeRight]} />
          </View>
          
          <View style={styles.characterContainer}>
            <View style={styles.character}>
              <View style={styles.characterBody} />
            </View>
            <View style={styles.calendar}>
              <View style={styles.calendarHeader} />
              <View style={styles.calendarGrid}>
                {[...Array(12)].map((_, i) => (
                  <View key={i} style={styles.calendarDot} />
                ))}
              </View>
            </View>
          </View>
        </View>

        {/* Content */}
        <View style={styles.content}>
          <Text style={styles.emptyTitle}>You have no</Text>
          <Text style={styles.emptyTitle}>appointments scheduled.</Text>
          <Text style={styles.emptySubtitle}>
            Book an appointment with a therapist to see this{"\n"}
            page filled with content and your heart filled{"\n"}
            with delight.
          </Text>

          <TouchableOpacity
            style={styles.button}
            onPress={() => router.push("./therapists")}
            activeOpacity={0.8}
          >
            <Text style={styles.buttonText}>Browse therapists</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#E8F5E9",
  },
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 8,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "700",
    color: "#1B5E20",
  },
  illustrationContainer: {
    height: 280,
    marginHorizontal: 24,
    marginTop: 20,
    position: "relative",
  },
  landscape: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 180,
  },
  hillBack: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 100,
    backgroundColor: "#A5D6A7",
    borderTopLeftRadius: 100,
    borderTopRightRadius: 100,
  },
  hillFront: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 60,
    backgroundColor: "#C5E1A5",
    borderTopLeftRadius: 80,
    borderTopRightRadius: 80,
  },
  tree: {
    position: "absolute",
    bottom: 50,
    width: 30,
    height: 50,
    backgroundColor: "#558B2F",
    borderRadius: 15,
  },
  treeLeft: {
    left: 40,
  },
  treeRight: {
    right: 60,
  },
  characterContainer: {
    position: "absolute",
    bottom: 60,
    left: "50%",
    marginLeft: -40,
    flexDirection: "row",
    alignItems: "flex-end",
  },
  character: {
    width: 60,
    height: 80,
    justifyContent: "flex-end",
    alignItems: "center",
  },
  characterBody: {
    width: 50,
    height: 50,
    backgroundColor: "#7CB342",
    borderRadius: 25,
    borderWidth: 3,
    borderColor: "#558B2F",
  },
  calendar: {
    width: 40,
    height: 40,
    backgroundColor: "#FFF",
    borderRadius: 8,
    padding: 6,
    marginLeft: 8,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  calendarHeader: {
    height: 4,
    backgroundColor: "#FF6B6B",
    borderRadius: 2,
    marginBottom: 4,
  },
  calendarGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  calendarDot: {
    width: 4,
    height: 4,
    backgroundColor: "#DDD",
    borderRadius: 2,
    marginBottom: 2,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 40,
    alignItems: "center",
  },
  emptyTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#1B5E20",
    textAlign: "center",
  },
  emptySubtitle: {
    fontSize: 14,
    color: "#558B2F",
    textAlign: "center",
    marginTop: 16,
    lineHeight: 20,
  },
  button: {
    backgroundColor: "#558B2F",
    paddingVertical: 16,
    paddingHorizontal: 48,
    borderRadius: 28,
    marginTop: 32,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  buttonText: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "600",
  },
});