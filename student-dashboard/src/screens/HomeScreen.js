import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, FlatList, ActivityIndicator, StyleSheet } from "react-native";
import CourseCard from "../components/CourseCard";
import CourseSummary from "../components/CourseSummary";
import SemesterFilter from "../components/SemesterFilter";
import useCourses from "../hooks/useCourses";
import { filterCourses, totalCredits } from "../utils/courseUtils";

export default function HomeScreen({ navigation }) {
  const { courses, loading, loaded, error, loadCourses } = useCourses();
  const [search, setSearch] = useState("");
  const [semester, setSemester] = useState("All");
  const filtered = filterCourses(courses, search, semester);

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <TouchableOpacity style={styles.loadButton} onPress={loadCourses} disabled={loading}>
          <Text style={styles.buttonText}>{loading ? "Loading..." : "Load Courses"}</Text>
        </TouchableOpacity>
        {loading && <ActivityIndicator size="large" color="#2563eb" style={styles.loader} />}
        {error !== "" && <Text style={styles.errorText}>{error}</Text>}
        <TextInput
          style={styles.searchInput}
          placeholder="Search course code or name"
          placeholderTextColor="#888"
          value={search}
          onChangeText={setSearch}
        />
        <SemesterFilter selected={semester} onSelect={setSemester} />
        <CourseSummary count={filtered.length} credits={totalCredits(filtered)} />
        <Text style={styles.sectionTitle}>Available Courses</Text>
        <FlatList
          data={filtered}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => (
            <CourseCard course={item} onPress={() => navigation.navigate("CourseDetails", { course: item })} />
          )}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            !loading && !error ? (
              <Text style={styles.emptyText}>{loaded ? "No courses found" : "Press Load Courses to begin"}</Text>
            ) : null
          }
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f7fb",
  },
  content: {
    flex: 1,
    padding: 16,
  },
  loadButton: {
    backgroundColor: "#2563eb",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 15,
  },
  buttonText: {
    color: "#ffffff",
    fontWeight: "bold",
    fontSize: 16,
  },
  loader: {
    marginBottom: 15,
  },
  errorText: {
    color: "#dc2626",
    textAlign: "center",
    marginBottom: 12,
  },
  searchInput: {
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 10,
    padding: 12,
    marginBottom: 15,
    color: "#111827",
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "bold",
    marginBottom: 12,
    color: "#111827",
  },
  listContent: {
    paddingBottom: 30,
    flexGrow: 1,
  },
  emptyText: {
    textAlign: "center",
    color: "#6b7280",
    marginTop: 40,
  },
});
