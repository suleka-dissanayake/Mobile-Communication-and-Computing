import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

const OPTIONS = ["All", "1", "2"];

export default function SemesterFilter({ selected, onSelect }) {
  return (
    <View style={styles.filterContainer}>
      {OPTIONS.map((value) => {
        const active = selected === value;
        return (
          <TouchableOpacity
            key={value}
            style={[styles.filterButton, active && styles.activeFilter]}
            onPress={() => onSelect(value)}
          >
            <Text style={[styles.filterText, active && styles.activeFilterText]}>
              {value === "All" ? "All" : `Semester ${value}`}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  filterContainer: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 15,
  },
  filterButton: {
    flex: 1,
    backgroundColor: "#e5e7eb",
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: "center",
  },
  activeFilter: {
    backgroundColor: "#2563eb",
  },
  filterText: {
    fontSize: 12,
    color: "#374151",
  },
  activeFilterText: {
    color: "#ffffff",
    fontWeight: "bold",
  },
});
