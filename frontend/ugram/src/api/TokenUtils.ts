function createBearerToken(): string {
  const idToken = localStorage.getItem("idToken");
  return `Bearer ${idToken}`;
}

export { createBearerToken };
