import { useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";

import { toggleWishlist } from "@/lib/store";

/** Saves or removes a piece for the signed-in customer and says what happened. */
export function useWishlistToggle() {
  const navigate = useNavigate();

  return (productId: string, description?: string) => {
    const result = toggleWishlist(productId);
    const extra = description ? { description } : {};
    if (result === "signed-out") {
      toast("Sign in to save pieces to your wishlist", {
        action: { label: "Sign in", onClick: () => void navigate({ to: "/auth" }) },
      });
    } else if (result === "loading") {
      toast("Your wishlist is still loading. Try again in a moment.");
    } else {
      toast(result === "saved" ? "Saved to your wishlist" : "Removed from your wishlist", extra);
    }
  };
}
