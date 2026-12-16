import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function CourseCard({ course, onPress }) {
  return (
    <TouchableOpacity style={styles.courseCard} onPress={onPress}>
      <View style={styles.courseHeader}>
        <Text style={styles.courseCode}>{course.code}</Text>
        <Text style={styles.arrow}>›</Text>
      </View>
      <Text style={styles.courseName}>{course.name}</Text>
      <Text style={styles.department}>{course.department}</Text>
      <View style={styles.courseFooter}>
        <Text style={styles.courseInfo}>Credits: {course.credits}</Text>
        <Text style={styles.courseInfo}>Semester: {course.semester}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  courseCard: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  courseHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  courseCode: {
    color: "#2563eb",
    fontWeight: "bold",
    fontSize: 13,
  },
  arrow: {
    fontSize: 24,
    color: "#9ca3af",
  },
  courseName: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#111827",
    marginTop: 5,
  },
  department: {
    color: "#6b7280",
    fontSize: 13,
    marginTop: 5,
  },
  courseFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 14,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: "#f3f4f6",
  },
  courseInfo: {
    color: "#374151",
    fontSize: 12,
  },
});
