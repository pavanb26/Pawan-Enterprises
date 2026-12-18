import { fireEvent, render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import App from "@/App";
import { categories, getProduct, movedProducts, products, searchProducts } from "@/data/products";
import { site } from "@/data/site";

const insert = vi.hoisted(() => vi.fn(() => Promise.resolve({ error: null })));
vi.mock("@/lib/supabase", () => ({ supabase: { from: () => ({ insert }) } }));

const open = (path: string) => {
  window.history.pushState({}, "", path);
  return render(<App />);
};

beforeEach(() => {
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
  insert.mockClear();
});

describe("contact links", () => {
  const paths = ["/", "/products", "/about", "/contact", ...products.map((p) => `/products/${p.id}`)];

  it.each(paths)("%s only uses the real business number", (path) => {
    const { container } = open(path);
    const links = [...container.querySelectorAll<HTMLAnchorElement>('a[href*="wa.me"], a[href^="tel:"]')];
    expect(links.length).toBeGreaterThan(0);
    links.forEach((a) =>
      expect(a.href).toMatch(/^(https:\/\/wa\.me\/918623900325\?text=|tel:\+(918623900325|918888771169)$)/),
    );
  });
});

describe("catalogue", () => {
  it("has all 39 brochure products, each in a known category with a unique id", () => {
    expect(products).toHaveLength(39);
    expect(new Set(products.map((p) => p.id)).size).toBe(39);
    const slugs = categories.map((c) => c.slug);
    products.forEach((p) => expect(slugs).toContain(p.category));
  });

  it("has a pack photo for everything except Pentora Wall Putty", () => {
    expect(products.filter((p) => !p.image).map((p) => p.id)).toEqual(["pentora-putty"]);
  });

  it("combines category, brand and search", () => {
    open("/products?category=tiles&brand=JointSeal");
    expect(screen.getAllByRole("article")).toHaveLength(3);
    fireEvent.change(screen.getByRole("searchbox"), { target: { value: "lite" } });
    expect(screen.getAllByRole("article")).toHaveLength(1);
    fireEvent.change(screen.getByRole("searchbox"), { target: { value: "zzz" } });
    fireEvent.click(screen.getByRole("button", { name: "Clear filters" }));
    expect(screen.getAllByRole("article")).toHaveLength(39);
  });

  it("puts the chosen pack size in the WhatsApp message", () => {
    open("/products/birla-putty");
    fireEvent.click(screen.getByRole("radio", { name: "40 kg" }));
    const link = screen.getByRole("link", { name: "Ask price for 40 kg" }) as HTMLAnchorElement;
    expect(new URL(link.href).searchParams.get("text")).toBe(
      "Hi, I am interested in Birla White Putty (40 kg)",
    );
  });

  it("keeps old product links working", () => {
    Object.values(movedProducts).forEach((id) => expect(getProduct(id)).toBeDefined());
    open("/products/wall-putty");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Birla White Putty");
  });

  it("shows a helpful page for an unknown product", () => {
    open("/products/nope");
    expect(screen.getByRole("heading", { name: "This product isn't here" })).toBeInTheDocument();
  });
});

describe("search", () => {
  it("matches a pack size written with or without a space", () => {
    expect(searchProducts("20 kg").some((p) => p.id === "smartcare-nta")).toBe(true);
    expect(searchProducts("20kg").some((p) => p.id === "smartcare-nta")).toBe(true);
  });

  it("matches a spec value", () => {
    expect(searchProducts("grey").some((p) => p.id === "lite-50")).toBe(true);
  });

  it("tolerates a small spelling mistake in a word of 4 or more letters", () => {
    expect(searchProducts("puty").some((p) => p.id === "birla-putty")).toBe(true);
  });

  it("does not tolerate a typo in a word under 4 letters", () => {
    // "ezi" is one letter from "ezy" (ezyCR8, SmartCare Ezy White), but is too short to fuzzy match.
    expect(searchProducts("ezi")).toHaveLength(0);
  });

  it("does not tolerate a typo in a number", () => {
    // "13" is one digit from the "12 MPa" spec on SmartCare Block Joining Mortar.
    expect(searchProducts("13").some((p) => p.id === "block-mortar")).toBe(false);
  });

  it("ranks name and type matches, then category, then specs and brand", () => {
    const results = searchProducts("paint");
    const indexOf = (id: string) => results.findIndex((p) => p.id === id);

    // Trutonex is a "Distemper paint" (type match).
    const nameOrType = indexOf("trutonex");
    // Pentora Acrylic Primer is in the "Paint and primer" category, but neither its name nor type says "paint".
    const categoryOnly = indexOf("pentora-primer");
    // SmartCare Tile Adhesive NTA is only Asian Paints branded; it isn't paint or primer itself.
    const brandOnly = indexOf("smartcare-nta");

    expect(nameOrType).toBeGreaterThanOrEqual(0);
    expect(categoryOnly).toBeGreaterThanOrEqual(0);
    expect(brandOnly).toBeGreaterThanOrEqual(0);
    expect(nameOrType).toBeLessThan(categoryOnly);
    expect(categoryOnly).toBeLessThan(brandOnly);
  });
});

describe("navigation", () => {
  it("shows the right page after clicking through links, even if scrollTo returns a promise", () => {
    window.scrollTo = vi.fn(() => Promise.resolve()) as unknown as typeof window.scrollTo;
    open("/");

    const mainNav = () => screen.getByRole("navigation", { name: "Main" });
    const h1 = () => screen.getByRole("heading", { level: 1 });

    expect(h1()).toHaveTextContent(site.tagline);

    fireEvent.click(within(mainNav()).getByRole("link", { name: "Products" }));
    expect(h1()).toHaveTextContent("Products");

    fireEvent.click(screen.getByRole("link", { name: /Birla White Putty/ }));
    expect(h1()).toHaveTextContent("Birla White Putty");

    fireEvent.click(within(mainNav()).getByRole("link", { name: "About" }));
    expect(h1()).toHaveTextContent("One supplier for the whole building");

    fireEvent.click(within(mainNav()).getByRole("link", { name: "Contact" }));
    expect(h1()).toHaveTextContent("Contact us");
  });
});

describe("contact form", () => {
  it("opens WhatsApp with the message and saves the enquiry", () => {
    const openTab = vi.spyOn(window, "open").mockReturnValue(null);
    open("/contact");
    const type = (label: RegExp, name: string, value: string) =>
      fireEvent.change(screen.getByLabelText(label), { target: { name, value } });
    type(/Full name/, "name", "पवन");
    type(/Mobile number/, "phone", "98765 43210");
    type(/Subject/, "subject", "Bulk order");
    type(/Message/, "message", "20 bags & delivery");
    fireEvent.click(screen.getByRole("button", { name: /Continue in WhatsApp/ }));

    const url = new URL(openTab.mock.calls[0][0] as string);
    expect(url.pathname).toBe("/918623900325");
    expect(url.searchParams.get("text")).toBe(
      "Hi, I am पवन\nPhone: 9876543210\nSubject: Bulk order\nMessage: 20 bags & delivery",
    );
    expect(insert).toHaveBeenCalledOnce();
    expect(screen.getByRole("status")).toHaveTextContent("Your message is ready in WhatsApp");
  });
});
