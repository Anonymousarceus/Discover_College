export interface User {
  name: string;
  email: string;
}

export function saveUser(user: User) {
  if (typeof window === "undefined") return;
  localStorage.setItem("user", JSON.stringify(user));
}

export function getUser(): User | null {
  if (typeof window === "undefined") return null;

  const user = localStorage.getItem("user");

  return user ? JSON.parse(user) : null;
}

export function logoutUser() {
  if (typeof window === "undefined") return;
  localStorage.removeItem("user");
}