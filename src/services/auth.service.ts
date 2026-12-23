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

export async function sendRegistrationOtp(input: {
  name: string;
  email: string;
  phone: string;
}): Promise<{ email: string; expiresMinutes: number }> {
  const res = await api.post("/auth/customer/send-otp", input);
  return unwrap<{ email: string; expiresMinutes: number }>(res);
}

export async function registerCustomer(input: RegisterInput): Promise<AuthPayload> {
  const res = await api.post("/auth/customer/register", input);
  return persist(unwrap<AuthPayload>(res));
}

export async function login(identifier: string, password: string): Promise<AuthPayload> {
  const res = await api.post("/auth/login", { identifier, password });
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

export async function exchangeSocialTicket(ticket: string): Promise<AuthPayload> {
  const res = await api.post("/auth/social/exchange", { ticket });
  return persist(unwrap<AuthPayload>(res));
}

export async function listSocialLinks(): Promise<Array<{ provider: string; provider_email?: string | null }>> {
  const res = await api.get("/auth/social/links");
  return unwrap<{ links: Array<{ provider: string; provider_email?: string | null }> }>(res).links || [];
}

export async function startSocialLink(
  provider: "google" | "facebook",
  locale: string,
): Promise<{ url: string }> {
  const res = await api.post(`/auth/social/${provider}/link`, { locale });
  return unwrap<{ url: string }>(res);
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

const authService = {
  sendRegistrationOtp,
  registerCustomer,
  login,
  logout,
  forgotPassword,
  resetPassword,
  getMe,
  updateMe,
  exchangeSocialTicket,
  listSocialLinks,
  startSocialLink,
};
export default authService;
