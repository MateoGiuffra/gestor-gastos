export const AUTH_COOKIE_NAME = "auth_token";
export const JWT_EXPIRATION = "24h";

export const COOKIE_OPTIONS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  maxAge: 24 * 60 * 60 * 1000,
};

export const RESPONSE_STATUS = {
  SUCCESS: "success",
  ERROR: "error",
} as const;
