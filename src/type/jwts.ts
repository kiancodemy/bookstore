export interface JwtPayload {
  lastName: string;
  name: string;
  email: string;
  sub: string;
  roles: {
    authority: string;
  }[];
  iat: number;
  exp: number;
}