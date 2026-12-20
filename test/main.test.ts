import { describe, it, expect } from "vitest"
import {
  analyzeEmail,
  isDisposable,
  isRoleEmail,
  isPublicProvider,
  isValidEmailFormat,
  hasValidMX
} from "../src"

// NOTE: Use known valid domains for DNS testing
const REAL_DOMAIN = "gmail.com"
const FAKE_DOMAIN = "invalid-domain-xyz-test.com"

describe("Email Format Validation", () => {
  it("accepts valid email format", () => {
    expect(isValidEmailFormat("user@gmail.com")).toBe(true)
  })

  it("rejects invalid email format", () => {
    expect(isValidEmailFormat("usergmail.com")).toBe(false)
    expect(isValidEmailFormat("user@")).toBe(false)
    expect(isValidEmailFormat("@gmail.com")).toBe(false)
    expect(isValidEmailFormat("")).toBe(false)
  })
})

describe("Disposable Email Detection", () => {
  it("detects disposable email provider", () => {
    // Replace with a known domain from your JSON file
    expect(isDisposable("test@mailinator.com")).toBe(true)
  })

  it("returns false for non-disposable provider", () => {
    expect(isDisposable("user@gmail.com")).toBe(false)
  })
})

describe("Role-based Email Detection", () => {
  it("detects role email", () => {
    expect(isRoleEmail("admin@company.com")).toBe(true)
    expect(isRoleEmail("support@company.com")).toBe(true)
  })

  it("ignores normal emails", () => {
    expect(isRoleEmail("john@company.com")).toBe(false)
  })
})

describe("Public Provider Detection", () => {
  it("detects public email domain", () => {
    expect(isPublicProvider("user@gmail.com")).toBe(true)
    expect(isPublicProvider("mike@yahoo.com")).toBe(true)
  })

  it("detects custom domain as not public", () => {
    expect(isPublicProvider("admin@companydomain.com")).toBe(false)
  })
})

describe("MX Record Checker", () => {
  it("returns true for valid domain", async () => {
    const hasMx = await hasValidMX(`test@${REAL_DOMAIN}`)
    expect(hasMx).toBe(true)
  })

  it("returns false for invalid domain", async () => {
    const hasMx = await hasValidMX(`test@${FAKE_DOMAIN}`)
    expect(hasMx).toBe(false)
  })
})

describe("Email Analyzer (Full Check)", () => {
  it("returns correct structure", async () => {
    const result = await analyzeEmail("admin@gmail.com")

    expect(result).toHaveProperty("input")
    expect(result).toHaveProperty("validFormat")
    expect(result).toHaveProperty("disposable")
    expect(result).toHaveProperty("roleBased")
    expect(result).toHaveProperty("publicProvider")
    expect(result).toHaveProperty("hasMx")
  })

  it("fails invalid email format early", async () => {
    const result = await analyzeEmail("invalid-email")

    expect(result.validFormat).toBe(false)
    expect(result.hasMx).toBe(false)
  })

  it("correctly analyzes public role email", async () => {
    const result = await analyzeEmail("info@gmail.com")

    expect(result.validFormat).toBe(true)
    expect(result.roleBased).toBe(true)
    expect(result.publicProvider).toBe(true)
  })
})
