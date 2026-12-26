import { act, renderHook, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

type Row = { user_id: string; product_id: string };

const db = vi.hoisted(() => ({ rows: [] as Row[], reads: 0 }));
const account = vi.hoisted(() => ({
  state: { ready: true, user: null as { id: string; email: string } | null },
  listeners: new Set<() => void>(),
}));

vi.mock("sonner", () => ({ toast: Object.assign(vi.fn(), { error: vi.fn() }) }));
vi.mock("@/lib/account", () => ({
  getAccount: () => account.state,
  watchAccount: (l: () => void) => {
    account.listeners.add(l);
    return () => account.listeners.delete(l);
  },
}));
vi.mock("@/integrations/supabase/client", () => ({
  supabase: {
    from: () => ({
      select: () => ({
        eq: (_: string, userId: string) => ({
          order: () => {
            db.reads += 1;
            return Promise.resolve({
              data: db.rows.filter((r) => r.user_id === userId),
              error: null,
            });
          },
        }),
      }),
      insert: (row: Row) => {
        db.rows.push(row);
        return Promise.resolve({ error: null });
      },
      delete: () => ({
        eq: (_: string, userId: string) => ({
          eq: (__: string, productId: string) => {
            db.rows = db.rows.filter((r) => !(r.user_id === userId && r.product_id === productId));
            return Promise.resolve({ error: null });
          },
        }),
      }),
    }),
  },
}));

function signIn(id: string | null) {
  account.state = { ready: true, user: id ? { id, email: `${id}@example.com` } : null };
  act(() => account.listeners.forEach((l) => l()));
}

async function mount() {
  vi.resetModules();
  const store = await import("@/lib/store");
  const hook = renderHook(() => store.useStore());
  return { store, wishlist: () => hook.result.current.wishlist };
}

beforeEach(() => {
  db.rows = [];
  db.reads = 0;
  account.listeners.clear();
  account.state = { ready: true, user: null };
  window.localStorage.clear();
});

describe("wishlist privacy", () => {
  it("shows a signed-out visitor an empty wishlist and saves nothing", async () => {
    // What an earlier version left behind in this browser.
    window.localStorage.setItem(
      "velora-store-v1",
      JSON.stringify({ bag: [], wishlist: ["coral-crush-blazer"] }),
    );
    const { store, wishlist } = await mount();

    expect(wishlist()).toEqual([]);
    expect(store.toggleWishlist("coral-crush-blazer")).toBe("signed-out");
    expect(wishlist()).toEqual([]);
    expect(db.rows).toEqual([]);
    expect(window.localStorage.getItem("velora-store-v1")).not.toContain("coral-crush-blazer");
  });

  it("saves a piece against the signed-in customer only", async () => {
    account.state = { ready: true, user: { id: "a", email: "a@example.com" } };
    const { store, wishlist } = await mount();
    await waitFor(() => expect(db.reads).toBe(1));

    let result = "";
    act(() => {
      result = store.toggleWishlist("coral-crush-blazer");
    });
    expect(result).toBe("saved");
    expect(db.rows).toEqual([{ user_id: "a", product_id: "coral-crush-blazer" }]);
    expect(window.localStorage.getItem("velora-store-v1") ?? "").not.toContain("coral-crush-blazer");
    expect(wishlist()).toEqual(["coral-crush-blazer"]);
  });

  it("empties on sign-out and loads the next customer's own pieces", async () => {
    db.rows = [
      { user_id: "a", product_id: "coral-crush-blazer" },
      { user_id: "b", product_id: "mint-hoodie" },
    ];
    account.state = { ready: true, user: { id: "a", email: "a@example.com" } };
    const { wishlist } = await mount();
    await waitFor(() => expect(wishlist()).toEqual(["coral-crush-blazer"]));

    signIn(null);
    expect(wishlist()).toEqual([]);

    signIn("b");
    expect(wishlist()).toEqual([]); // nothing of A's while B's list loads
    await waitFor(() => expect(wishlist()).toEqual(["mint-hoodie"]));
  });
});
