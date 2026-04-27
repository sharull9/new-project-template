export type AuthUser = {
  id: string;
  name: string;
  email: string;
  phone?: string;
  roles: string[];
  permissions: string[];
};

export type AuthTokenPayload = {
  accessToken: string;
  refreshToken?: string;
  token?: string;
  user?: AuthUser;
};

export type SignInResponse = AuthTokenPayload & {
  success?: boolean;
  message?: string;
  data?: AuthTokenPayload;
};
