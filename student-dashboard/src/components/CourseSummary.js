import { View, Text, StyleSheet } from "react-native";

function Box({ label, value }) {
  return (
    <View style={styles.summaryBox}>
      <Text style={styles.summaryLabel}>{label}</Text>
      <Text style={styles.summaryValue}>{value}</Text>
    </View>
  );
}

export default function CourseSummary({ count, credits }) {
  return (
    <View style={styles.summaryContainer}>
      <Box label="Total Courses" value={count} />
      <Box label="Total Credits" value={credits} />
    </View>
  );
}

const styles = StyleSheet.create({
  summaryContainer: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 18,
  },
  summaryBox: {
    flex: 1,
    backgroundColor: "#ffffff",
    padding: 16,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  summaryLabel: {
    color: "#6b7280",
    fontSize: 12,
  },
  summaryValue: {
    color: "#1e40af",
    fontSize: 26,
    fontWeight: "bold",
    marginTop: 5,
  },
});
