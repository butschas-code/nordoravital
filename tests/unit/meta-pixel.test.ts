import { describe, expect, it } from "vitest";
import { energProductFromPath } from "@/lib/meta-pixel";
import { contentSecurityPolicy } from "@/lib/security-headers";
import { parseEnv } from "@/lib/env";

describe("Meta Pixel", () => {
  it("recognises enerG+ product pages only", () => {
    expect(energProductFromPath("/de/energ-plus/power-pants")).toBe("power-pants");
    expect(energProductFromPath("/en/energ-plus/power-socks-plus/")).toBe("power-socks-plus");
    expect(energProductFromPath("/de/energ-plus/faq")).toBeUndefined();
    expect(energProductFromPath("/de/energ-plus")).toBeUndefined();
  });

  it("lets the CSP load the pixel script and send its events", () => {
    const csp = contentSecurityPolicy(false, undefined);
    expect(csp).toMatch(/script-src [^;]*https:\/\/connect\.facebook\.net/);
    expect(csp).toMatch(/connect-src [^;]*https:\/\/www\.facebook\.com/);
    expect(csp).toMatch(/img-src [^;]*https:\/\/www\.facebook\.com/);
    expect(csp).toMatch(/frame-src https:\/\/www\.facebook\.com/);
    expect(csp).toMatch(/form-action 'self' https:\/\/www\.facebook\.com/);
  });

  it("accepts a numeric pixel ID and rejects anything else", () => {
    expect(parseEnv({ NEXT_PUBLIC_META_PIXEL_ID: "1234567890123456" }).success).toBe(true);
    expect(parseEnv({ NEXT_PUBLIC_META_PIXEL_ID: "fbq-123" }).success).toBe(false);
    expect(parseEnv({ NEXT_PUBLIC_META_PIXEL_ID: "" }).success).toBe(true);
  });
});
