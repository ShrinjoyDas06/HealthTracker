import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet, Text } from "react-native";

export default function Profile() {
  return (
    <LinearGradient colors={["#ffecd2", "#fcb69f"]} style={styles.container}>
      <Text style={styles.title}>Your Profile</Text>
      <Text style={styles.text}>Name: Rick</Text>
      <Text style={styles.text}>Email: rick@example.com</Text>
      <Text style={styles.text}>Therapy Goals: Sleep improvement</Text>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20 },
  text: { fontSize: 16, marginBottom: 10 },
});
