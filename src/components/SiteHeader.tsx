import { Link } from "@tanstack/react-router";
import { Heart, Menu, Search, ShoppingBag, User } from "lucide-react";
import { useMemo, useState } from "react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useSignOut } from "@/hooks/use-sign-out";
import { useAccount } from "@/lib/account";
import { formatINR } from "@/lib/pricing";
import { categoryLabels, products } from "@/lib/products";
import { bagCount, useStore } from "@/lib/store";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/shop", label: "Shop" },
  { to: "/women", label: "Women" },
  { to: "/men", label: "Men" },
  { to: "/accessories", label: "Accessories" },
] as const;

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link
      to="/"
      aria-label="VÉLORA home"
      className={`font-display text-2xl font-extrabold tracking-[-0.04em] md:text-3xl ${className}`}
    >
      VÉLORA<span className="text-coral">.</span>
    </Link>
  );
}

function CountBadge({ count }: { count: number }) {
  if (count === 0) return null;
  return (
    <span className="absolute -right-0.5 -top-0.5 grid min-w-5 place-items-center rounded-full bg-coral px-1 text-[11px] font-bold leading-5 text-charcoal">
      {count}
    </span>
  );
}

const iconButton =
  "relative grid size-11 place-items-center rounded-full transition-colors duration-300 hover:bg-sun focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring";

function SearchDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  const [query, setQuery] = useState("");
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products.slice(0, 4);
    return products.filter(
      (p) => p.name.toLowerCase().includes(q) || categoryLabels[p.category].toLowerCase().includes(q),
    );
  }, [query]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="top-[12%] translate-y-0 rounded-3xl p-6 sm:max-w-xl">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl font-extrabold tracking-tight">
            Search VÉLORA
          </DialogTitle>
          <DialogDescription>Find a piece by name or section.</DialogDescription>
        </DialogHeader>
        <div className="relative">
          <Search className="pointer-events-none absolute left-5 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" />
          <input
            autoFocus
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Blazer, hoodie, sunglasses…"
            aria-label="Search products"
            className="h-14 w-full rounded-full border border-input bg-card pl-14 pr-5 text-base focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring/40"
          />
        </div>
        <ul className="max-h-[50vh] space-y-1 overflow-y-auto">
          {results.length === 0 && (
            <li className="py-6 text-center text-muted-foreground">
              Nothing matches “{query}” yet.
            </li>
          )}
          {results.map((p) => (
            <li key={p.id}>
              <Link
                to="/product/$id"
                params={{ id: p.id }}
                onClick={() => onOpenChange(false)}
                className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 rounded-2xl p-2 transition-colors hover:bg-accent"
              >
                <img
                  src={p.image}
                  alt=""
                  loading="lazy"
                  className="size-14 shrink-0 rounded-xl object-cover"
                />
                <span className="min-w-0">
                  <span className="block truncate font-semibold">{p.name}</span>
                  <span className="text-sm text-muted-foreground">{categoryLabels[p.category]}</span>
                </span>
                <span className="shrink-0 font-display font-bold">{formatINR(p.price)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </DialogContent>
    </Dialog>
  );
}

function AccountControl() {
  const account = useAccount();
  const signOut = useSignOut();

  if (!account.user) {
    return (
      <Link to="/auth" aria-label="Sign in" className={iconButton}>
        <User className="size-5" />
      </Link>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button type="button" aria-label="Account" className={`${iconButton} bg-mint`}>
          <User className="size-5" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-64 rounded-2xl p-2">
        <DropdownMenuLabel className="font-normal">
          <span className="block text-sm text-muted-foreground">Signed in as</span>
          <span className="block truncate font-semibold">{account.user.email}</span>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild className="cursor-pointer rounded-xl px-3 py-2.5">
          <Link to="/account">My account</Link>
        </DropdownMenuItem>
        <DropdownMenuItem
          className="cursor-pointer rounded-xl px-3 py-2.5"
          onSelect={() => void signOut()}
        >
          Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function SiteHeader() {
  const { bag, wishlist } = useStore();
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <p className="eyebrow bg-charcoal px-4 py-2.5 text-center text-[0.65rem] text-cream md:text-[0.72rem]">
        New season. New energy. Free shipping on orders above ₹1,999.
      </p>
      <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
        <div className="shell grid h-16 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 md:h-20">
          <div className="flex items-center gap-1">
            <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
              <SheetTrigger asChild>
                <button type="button" aria-label="Open menu" className={`${iconButton} -ml-2 lg:hidden`}>
                  <Menu className="size-5" />
                </button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[85vw] max-w-sm bg-background p-6">
                <SheetHeader className="p-0 text-left">
                  <SheetTitle className="font-display text-2xl font-extrabold tracking-tight">
                    VÉLORA<span className="text-coral">.</span>
                  </SheetTitle>
                </SheetHeader>
                <nav className="mt-8 flex flex-col" aria-label="Mobile">
                  {[...NAV, { to: "/new-arrivals", label: "New Arrivals" } as const].map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setMenuOpen(false)}
                      className="display border-b border-border py-4 text-3xl transition-colors hover:text-coral"
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
            <Logo />
          </div>

          <nav className="hidden items-center justify-center gap-1 lg:flex" aria-label="Main">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: true }}
                activeProps={{ className: "bg-charcoal text-cream hover:bg-charcoal" }}
                className="eyebrow rounded-full px-4 py-2.5 transition-colors duration-300 hover:bg-mint"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <span className="lg:hidden" />

          <div className="flex items-center gap-0.5 md:gap-1">
            <button
              type="button"
              aria-label="Search"
              onClick={() => setSearchOpen(true)}
              className={iconButton}
            >
              <Search className="size-5" />
            </button>
            <Link to="/wishlist" aria-label={`Wishlist, ${wishlist.length} saved`} className={iconButton}>
              <Heart className="size-5" />
              <CountBadge count={wishlist.length} />
            </Link>
            <Link to="/cart" aria-label={`Cart, ${bagCount(bag)} items`} className={iconButton}>
              <ShoppingBag className="size-5" />
              <CountBadge count={bagCount(bag)} />
            </Link>
            <AccountControl />
          </div>
        </div>
      </header>
      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
    </>
  );
}
