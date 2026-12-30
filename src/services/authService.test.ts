import { loginUser } from "./authService";

const testUser = { id: 1, username: "testuser1", password: "test-only-1", name: "Test User One" };

function mockFetch(users: object[]) {
  global.fetch = jest.fn().mockResolvedValue({ ok: true, json: async () => users });
}

test("returns the user without the password", async () => {
  mockFetch([testUser]);
  await expect(loginUser("testuser1", "test-only-1")).resolves.toEqual({
    id: 1,
    username: "testuser1",
    name: "Test User One",
  });
});

test("rejects an unknown user", async () => {
  mockFetch([]);
  await expect(loginUser("nobody", "x")).rejects.toThrow("Wrong username or password.");
});
