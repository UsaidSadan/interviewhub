import { jwtUtils } from "../utils/jwt";
import { env } from "../config/env";

describe("JWT Utils", () => {
  const mockPayload = { id: "123", email: "test@example.com" };

  it("should generate a valid access token", () => {
    const token = jwtUtils.generateAccessToken({ id: mockPayload.id, email: mockPayload.email });
    expect(token).toBeDefined();
    expect(typeof token).toBe("string");
  });

  it("should verify a valid access token", () => {
    const token = jwtUtils.generateAccessToken({ id: mockPayload.id, email: mockPayload.email });
    const decoded = jwtUtils.verifyAccessToken(token) as any;
    
    expect(decoded).toBeDefined();
    expect(decoded.id).toBe(mockPayload.id);
    expect(decoded.email).toBe(mockPayload.email);
  });

  it("should throw error for invalid token verification", () => {
    expect(() => {
      jwtUtils.verifyAccessToken("invalid.token.string");
    }).toThrow();
  });
});
