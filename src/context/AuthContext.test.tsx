import { renderHook } from "@testing-library/react";
import { AuthProvider, useAuth } from "./AuthContext";

test("useAuth restores the saved user", () => {
  const user = { id: 1, username: "testuser1", name: "Test User One" };
  localStorage.setItem("user", JSON.stringify(user));
  const { result } = renderHook(() => useAuth(), { wrapper: AuthProvider });
  expect(result.current.user).toEqual(user);
});
