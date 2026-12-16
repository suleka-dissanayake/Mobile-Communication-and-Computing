// Set EXPO_PUBLIC_API_URL in a .env file to point at your API.
const API_URL = process.env.EXPO_PUBLIC_API_URL || "http://localhost:3000/courses";

export async function fetchCourses() {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);
  try {
    const response = await fetch(API_URL, { signal: controller.signal });
    if (!response.ok) throw new Error(`Unable to retrieve courses (${response.status})`);
    const data = await response.json();
    if (!Array.isArray(data)) throw new Error("Invalid API response");
    return data;
  } catch (err) {
    if (err.name === "AbortError") throw new Error("The server took too long to respond");
    throw err;
  } finally {
    clearTimeout(timeout);
  }
}
