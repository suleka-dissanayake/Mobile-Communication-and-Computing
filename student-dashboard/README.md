# University Course Information System

## University of Vavuniya
### Faculty of Applied Science
### Department of Physical Science

## 1. Project Overview

This mobile application is developed using React Native and Expo.
It retrieves undergraduate course information from a REST API
and allows users to search, filter, and view course details.

## 2. Technologies Used

- React Native
- Expo
- JavaScript
- React Navigation
- REST API
- JSON Server

## 3. Installation

```bash
npm install
```

## 4. Run the Application

Terminal 1 (sample API):

```bash
npm run api
```

Terminal 2 (app):

```bash
npm run web     # browser
npm start       # phone, using Expo Go
```

## 5. API Configuration

The default is `http://localhost:3000/courses`. To use a phone or another server,
copy `.env.example` to `.env`, set the address, and restart Expo.

## 6. Application Features

### 6.1 Load Courses

- Retrieve course information from the REST API.
- Display a loading indicator while retrieving data.
- Display an error message if the request fails.

### 6.2 Search Courses

- Search courses by course code.
- Search courses by course name.
- Perform case-insensitive searching.

### 6.3 Semester Filtering

Filter courses using the following options:

- All
- Semester 1
- Semester 2

### 6.4 Course Counter

- Display the total number of filtered courses.
- Calculate and display the total number of credits.
- Automatically update both values when searching or filtering.

### 6.5 Course List

Display the following information using FlatList:

- Course Code
- Course Name
- Department
- Number of Credits
- Semester

### 6.6 Course Details

When a course is selected, navigate to the Course Details screen.

Display the following information:

- Course Code
- Course Name
- Number of Credits
- Lecturer Name
- Semester
- Department

### 6.7 Back Navigation

Use the Back to Courses button to return to the home screen.

## 7. React Native Components

The application uses the following components:

- View
- Text
- TextInput
- TouchableOpacity
- FlatList
- ScrollView
- ActivityIndicator
- StyleSheet

## 8. React Concepts

- useState
- Event Handling
- Conditional Rendering
- Fetch API
- Async/Await
- Array Filtering
- Array Mapping
- Array Reduction
- Stack Navigation
- Passing Route Parameters

## 9. Project Structure

```text
App.js, index.js, app.json, package.json, db.json
src/
  navigation/  screens/  components/
  hooks/       services/ utils/      theme/
```

## 10. Troubleshooting

If the application cannot retrieve course information:

- Check the network connection.
- Verify the API address.
- Ensure the JSON Server is running.
- Check whether the API is accessible through the browser.

If the application fails to start, clear the Expo cache:

```bash
npx expo start --clear
```
