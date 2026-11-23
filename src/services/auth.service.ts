import api, {
  clearAuthTokens,
  getAccessToken,
  setAuthTokens,
  unwrap,
} from "@/lib/api";
import type {
  AuthPayload,
  CustomerUser,
  ProfileUpdateInput,
  RegisterInput,
} from "@/types/customer";

function persist(payload: AuthPayload): AuthPayload {
  if (payload.accessToken) {
    setAuthTokens(payload.accessToken, payload.refreshToken);
  }
  return payload;
}

export async function registerCustomer(input: RegisterInput): Promise<AuthPayload> {
  const res = await api.post("/auth/customer/register", input);
  return persist(unwrap<AuthPayload>(res));
}

export async function login(email: string, password: string): Promise<AuthPayload> {
  const res = await api.post("/auth/login", { email, password });
  return persist(unwrap<AuthPayload>(res));
}

export async function logout(): Promise<void> {
  try {
    if (getAccessToken()) await api.post("/auth/logout");
  } catch {
    // always clear local session
  } finally {
    clearAuthTokens();
  }
}

export async function forgotPassword(email: string): Promise<void> {
  await api.post("/auth/forgot-password", { email });
}

export async function resetPassword(token: string, password: string): Promise<void> {
  await api.post("/auth/reset-password", { token, password });
}

export async function getMe(): Promise<CustomerUser> {
  const res = await api.get("/auth/me");
  return unwrap<{ user: CustomerUser }>(res).user;
}

export async function updateMe(input: ProfileUpdateInput): Promise<CustomerUser> {
  const res = await api.put("/auth/me", input);
  const data = unwrap<{ user?: CustomerUser }>(res);
  return data.user ?? (await getMe());
}

const authService = { registerCustomer, login, logout, forgotPassword, resetPassword, getMe, updateMe };
export default authService;
