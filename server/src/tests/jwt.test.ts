import { jwtUtils } from "../utils/jwt";
import { env } from "../config/env";
import { TokenPayload } from "../utils/jwt";

describe("JWT Utils", () => {
  const mockPayload: TokenPayload = { id: "123", email: "test@example.com", role: "user" };

  it("should generate a valid access token", () => {
    const token = jwtUtils.generateAccessToken({ id: mockPayload.id, email: mockPayload.email, role: mockPayload.role });
    expect(token).toBeDefined();
    expect(typeof token).toBe("string");
  });

  it("should verify a valid access token", () => {
    const token = jwtUtils.generateAccessToken({ id: mockPayload.id, email: mockPayload.email, role: mockPayload.role });
    const decoded = jwtUtils.verifyAccessToken(token) as any;
    
    expect(decoded).toBeDefined();
    expect(decoded.id).toBe(mockPayload.id);
    expect(decoded.email).toBe(mockPayload.email);
    expect(decoded.role).toBe(mockPayload.role);
  });

  it("should throw error for invalid token verification", () => {
    expect(() => {
      jwtUtils.verifyAccessToken("invalid.token.string");
    }).toThrow();
  });
});
