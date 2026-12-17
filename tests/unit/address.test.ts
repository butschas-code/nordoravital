import { describe, expect, it } from "vitest";
import { addressProblems, formatAddressLines, splitStreet } from "@/lib/energ-plus/address";
import { energMemberCrmLead, energOrderEmail, energOrderSchema, type EnergOrder } from "@/lib/server/enquiry";

const us = {
  country: "US" as const,
  street: "East Tolbert Road",
  houseNumber: "2286",
  postalCode: "43123",
  city: "Grove City",
  state: "OH",
};

describe("split postal address", () => {
  it("requires a US state and a 5-digit ZIP, and no state elsewhere", () => {
    expect(addressProblems(us)).toEqual([]);
    expect(addressProblems({ ...us, state: "" })).toEqual(["state"]);
    expect(addressProblems({ ...us, state: "XX" })).toEqual(["state"]);
    expect(addressProblems({ ...us, postalCode: "4312" })).toEqual(["postalCode"]);
    expect(addressProblems({ ...us, postalCode: "43123-4567" })).toEqual([]);
    expect(addressProblems({ ...us, country: "DE", postalCode: "10115" })).toEqual(["state"]);
  });

  it("requires street, house number, city, a known country, and a postcode where countries use one", () => {
    expect(addressProblems({ country: "", street: "", houseNumber: "", city: "" })).toEqual([
      "country",
      "street",
      "houseNumber",
      "postalCode",
      "city",
    ]);
    expect(addressProblems({ country: "AE", street: "Sheikh Zayed Rd", houseNumber: "1", city: "Dubai" })).toEqual([]);
    expect(addressProblems({ country: "LV", street: "Brīvības iela", houseNumber: "21", postalCode: "LV-1010", city: "Rīga" })).toEqual([]);
  });

  it("splits a house number typed or autofilled into the street field", () => {
    expect(splitStreet("DE", "Hauptstraße 12a")).toEqual({ street: "Hauptstraße", houseNumber: "12a" });
    expect(splitStreet("US", "2286 East Tolbert Road")).toEqual({ street: "East Tolbert Road", houseNumber: "2286" });
    expect(splitStreet("DE", "Hauptstraße")).toBeNull();
  });

  it("formats the address in the country's order", () => {
    expect(formatAddressLines(us)).toEqual(["2286 East Tolbert Road", "Grove City, OH 43123", "United States"]);
    expect(formatAddressLines({ country: "DE", street: "Hauptstraße", houseNumber: "12", postalCode: "10115", city: "Berlin" })).toEqual([
      "Hauptstraße 12",
      "10115 Berlin",
      "Germany",
    ]);
  });

  it("rejects a US order without a state and puts the full address in the team email", () => {
    const order = {
      firstName: "Steve",
      lastName: "P",
      email: "s@example.com",
      ...us,
      memberStatus: "none",
      items: [{ product: "power-shirt", variant: "celadon-green", size: "2XL", quantity: 1 }],
      locale: "en",
      consent: true,
    };
    expect(energOrderSchema.safeParse(order).success).toBe(true);
    const bad = energOrderSchema.safeParse({ ...order, state: undefined });
    expect(bad.success).toBe(false);
    expect(bad.error?.issues.map((i) => i.path[0])).toContain("state");
    const mail = energOrderEmail(order as EnergOrder, "from@x", "to@x");
    expect(mail.text).toContain("Delivery address: 2286 East Tolbert Road\nGrove City, OH 43123\nUnited States");
  });

  it("sends each address part to the CRM", () => {
    const lead = energMemberCrmLead({
      firstName: "A",
      lastName: "B",
      email: "a@example.com",
      phone: "+1 555 0100",
      ...us,
      interest: "prices",
      language: "en",
      locale: "en",
      consent: true,
    });
    expect(lead).toMatchObject({ country: "United States", city: "Grove City", address: "2286 East Tolbert Road, Grove City, OH 43123, United States" });
    expect(lead.details).toMatchObject({ country_code: "US", street: "East Tolbert Road", house_number: "2286", postal_code: "43123", state: "OH" });
  });
});
