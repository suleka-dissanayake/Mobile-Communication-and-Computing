import {View, StyleSheet, TouchableOpacity, Text, ScrollView} from 'react-native'

export default function CourseScreen({route, navigation}) {
    const {course} = route.params

    return (
        <ScrollView style={styles.container}>
            <View>
                <Text>Course Details</Text>
                <Text>Undergraduate course information</Text>
            </View>

            <View>
                <Text>Course Name</Text>
                <Text>{course.name}</Text>

                <Text>Course code</Text>
                <Text>{course.code}</Text>

                <Text>Number of values</Text>
                <Text>{course.credits}</Text>

                <Text>Semester</Text>
                <Text>{course.semester}</Text>

                <Text>Department</Text>
                <Text>{course.department}</Text>
            </View>

            <TouchableOpacity>
                onPress={() => navigation.goBack()}
                <Text>Back to course</Text>
            </TouchableOpacity>
        </ScrollView>
    )
}