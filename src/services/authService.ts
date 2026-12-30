import { User } from "../types";

const API_URL = "http://localhost:3001";

export async function loginUser(username: string, password: string): Promise<User> {
  const response = await fetch(`${API_URL}/users?username=${encodeURIComponent(username)}`);

  if (!response.ok) {
    throw new Error("Server error. Please try again.");
  }

  const users = await response.json();

  if (users.length === 0 || users[0].password !== password) {
    throw new Error("Wrong username or password.");
  }

  // Return the user without the password
  return { id: users[0].id, username: users[0].username, name: users[0].name };
}
