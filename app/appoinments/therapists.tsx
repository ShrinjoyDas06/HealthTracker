import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const therapists = [
  {
    id: "1",
    name: "Jane Robinson, MD",
    specialty: "Sleep help, anxiety",
    tag: "Best help in anxiety, deep issues",
    avatar: "👩‍⚕️",
    color: "#E1BEE7",
  },
  {
    id: "2",
    name: "Jane Robinson, MD, PsyD",
    specialty: "Endorsed by Jamie North",
    tag: "Great match therapists",
    avatar: "👩‍⚕️",
    color: "#BBDEFB",
  },
  {
    id: "3",
    name: "Kevin Ko, MD",
    specialty: "Sleep help, endorsed by Kaylee",
    tag: "",
    avatar: "👨‍⚕️",
    color: "#C5E1A5",
  },
  {
    id: "4",
    name: "Jane Robinson, MD, PsyD",
    specialty: "Sleep help, anxiety",
    tag: "Specializing in Sleep Help",
    avatar: "👩‍⚕️",
    color: "#FFE0B2",
  },
  {
    id: "5",
    name: "Kieran Adebayo, MD, PsyD",
    specialty: "Sleep help, everyday help",
    tag: "",
    avatar: "👨‍⚕️",
    color: "#F8BBD0",
  },
  {
    id: "6",
    name: "Jim McCullough, PsyD",
    specialty: "Sleep help, anxiety help",
    tag: "",
    avatar: "👨‍⚕️",
    color: "#B2DFDB",
  },
];

export default function Therapists() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <LinearGradient colors={["#E8EAF6", "#C5CAE9"]} style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color="#1A237E" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Therapists</Text>
          <View style={styles.placeholder} />
        </View>

        {/* SOS Button */}
        <TouchableOpacity style={styles.sosButton}>
          <Text style={styles.sosText}>SOS</Text>
        </TouchableOpacity>

        {/* Illustration */}
        <View style={styles.illustrationContainer}>
          <View style={styles.landscape}>
            <View style={styles.hillBack} />
            <View style={styles.hillMid} />
            <View style={[styles.treeSmall, { left: 60 }]} />
            <View style={[styles.treeSmall, { right: 80 }]} />
          </View>
          
          <View style={styles.characters}>
            <View style={[styles.character, { backgroundColor: "#7CB342" }]} />
            <View style={[styles.characterSmall, { backgroundColor: "#FF9800" }]} />
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          <TouchableOpacity style={styles.actionButton}>
            <View style={styles.iconCircle}>
              <Ionicons name="calendar-outline" size={20} color="#558B2F" />
            </View>
            <Text style={styles.actionText}>Schedule</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <View style={styles.iconCircle}>
              <Ionicons name="search-outline" size={20} color="#558B2F" />
            </View>
            <Text style={styles.actionText}>Search</Text>
          </TouchableOpacity>
        </View>

        {/* Quick Match Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick match</Text>
          <View style={styles.quickMatchCard}>
            <View style={styles.quickMatchContent}>
              <View style={[styles.avatar, { backgroundColor: "#E1BEE7" }]}>
                <Text style={styles.avatarText}>👩‍⚕️</Text>
              </View>
              <View style={styles.quickMatchInfo}>
                <Text style={styles.therapistName}>Jane Robinson, MD</Text>
                <Text style={styles.therapistSpecialty}>Sleep help, anxiety</Text>
                <View style={styles.tagContainer}>
                  <View style={styles.tagIcon}>
                    <Ionicons name="moon" size={12} color="#7E57C2" />
                  </View>
                  <Text style={styles.tagText}>Best help in{"\n"}anxiety, deep issues</Text>
                </View>
              </View>
            </View>
          </View>
        </View>

        {/* Therapist List */}
        <View style={styles.listHeader}>
          <Text style={styles.listTitle}>Great match therapists</Text>
        </View>

        <FlatList
          data={therapists.slice(1)}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.therapistCard}
              onPress={() =>
                router.push({
                  pathname: "./session" as any,
                  params: { name: item.name, specialty: item.specialty },
                })
              }
              activeOpacity={0.7}
            >
              <View style={[styles.avatar, { backgroundColor: item.color }]}>
                <Text style={styles.avatarText}>{item.avatar}</Text>
              </View>
              <View style={styles.therapistInfo}>
                {item.tag ? (
                  <Text style={styles.therapistTag}>{item.tag}</Text>
                ) : null}
                <Text style={styles.therapistName}>{item.name}</Text>
                <Text style={styles.therapistSpecialty}>{item.specialty}</Text>
              </View>
            </TouchableOpacity>
          )}
        />
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#E8EAF6",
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
    color: "#1A237E",
  },
  placeholder: {
    width: 40,
  },
  sosButton: {
    position: "absolute",
    top: 60,
    left: 20,
    backgroundColor: "#FF6B6B",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    zIndex: 10,
  },
  sosText: {
    color: "#FFF",
    fontWeight: "700",
    fontSize: 12,
  },
  illustrationContainer: {
    height: 180,
    marginHorizontal: 16,
    marginTop: 10,
    position: "relative",
  },
  landscape: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 120,
  },
  hillBack: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 80,
    backgroundColor: "#B39DDB",
    borderTopLeftRadius: 80,
    borderTopRightRadius: 80,
    opacity: 0.3,
  },
  hillMid: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 50,
    backgroundColor: "#C5CAE9",
    borderTopLeftRadius: 60,
    borderTopRightRadius: 60,
  },
  treeSmall: {
    position: "absolute",
    bottom: 40,
    width: 20,
    height: 35,
    backgroundColor: "#7CB342",
    borderRadius: 10,
  },
  characters: {
    position: "absolute",
    bottom: 50,
    left: "50%",
    marginLeft: -35,
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 12,
  },
  character: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    borderWidth: 3,
    borderColor: "#558B2F",
  },
  characterSmall: {
    width: 35,
    height: 35,
    borderRadius: 17.5,
    borderWidth: 2,
    borderColor: "#E65100",
    marginBottom: 5,
  },
  actionButtons: {
    flexDirection: "row",
    paddingHorizontal: 24,
    paddingTop: 16,
    gap: 16,
  },
  actionButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 24,
    gap: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  iconCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#F1F8E9",
    justifyContent: "center",
    alignItems: "center",
  },
  actionText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1B5E20",
  },
  section: {
    paddingHorizontal: 24,
    paddingTop: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1A237E",
    marginBottom: 12,
  },
  quickMatchCard: {
    backgroundColor: "#FFF",
    borderRadius: 20,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  quickMatchContent: {
    flexDirection: "row",
    gap: 12,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: {
    fontSize: 32,
  },
  quickMatchInfo: {
    flex: 1,
  },
  therapistName: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1A237E",
    marginBottom: 4,
  },
  therapistSpecialty: {
    fontSize: 13,
    color: "#666",
    marginBottom: 8,
  },
  tagContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  tagIcon: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: "#EDE7F6",
    justifyContent: "center",
    alignItems: "center",
  },
  tagText: {
    fontSize: 11,
    color: "#7E57C2",
    lineHeight: 14,
  },
  listHeader: {
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 12,
  },
  listTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1A237E",
  },
  listContent: {
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
  therapistCard: {
    flexDirection: "row",
    backgroundColor: "#FFF",
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    gap: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  therapistInfo: {
    flex: 1,
  },
  therapistTag: {
    fontSize: 12,
    fontWeight: "600",
    color: "#7E57C2",
    marginBottom: 4,
  },
});