import {
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  Heart,
  MapPin,
  Menu,
  MessageCircle,
  Minus,
  Package,
  Phone,
  Plus,
  Shield,
  ShoppingCart,
  Star,
  Truck,
  X,
  Zap,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

// ==================== Types ====================
interface Product {
  id: string;
  name: string;
  price: number;
  unit: string;
  image: string;
  category: string;
}

interface CartItem extends Product {
  quantity: number;
}

// ==================== Products Data ====================
const PRODUCTS: Product[] = [
  // Grocery Staples
  {
    id: "atta",
    name: "Aashirvaad Atta",
    price: 280,
    unit: "5kg bag",
    image: "/assets/generated/product-atta.dim_400x400.jpg",
    category: "Grocery Staples",
  },
  {
    id: "rice",
    name: "India Gate Basmati Rice",
    price: 450,
    unit: "5kg bag",
    image: "/assets/generated/product-rice.dim_400x400.jpg",
    category: "Grocery Staples",
  },
  {
    id: "oil",
    name: "Fortune Sunflower Oil",
    price: 140,
    unit: "1L bottle",
    image: "/assets/generated/product-oil.dim_400x400.jpg",
    category: "Grocery Staples",
  },
  {
    id: "dal",
    name: "Toor Dal",
    price: 120,
    unit: "1kg pack",
    image: "/assets/generated/product-dal.dim_400x400.jpg",
    category: "Grocery Staples",
  },
  {
    id: "moong-dal",
    name: "Moong Dal",
    price: 130,
    unit: "1kg pack",
    image: "/assets/generated/product-dal.dim_400x400.jpg",
    category: "Grocery Staples",
  },
  {
    id: "chana-dal",
    name: "Chana Dal",
    price: 110,
    unit: "1kg pack",
    image: "/assets/generated/product-dal.dim_400x400.jpg",
    category: "Grocery Staples",
  },
  {
    id: "mustard-oil",
    name: "Dhara Mustard Oil",
    price: 160,
    unit: "1L bottle",
    image: "/assets/generated/product-oil.dim_400x400.jpg",
    category: "Grocery Staples",
  },
  {
    id: "basmati-rice",
    name: "Kohinoor Basmati Rice",
    price: 480,
    unit: "5kg bag",
    image: "/assets/generated/product-rice.dim_400x400.jpg",
    category: "Grocery Staples",
  },
  {
    id: "sooji",
    name: "Sooji (Semolina)",
    price: 45,
    unit: "500g pack",
    image: "/assets/generated/product-atta.dim_400x400.jpg",
    category: "Grocery Staples",
  },
  {
    id: "besan",
    name: "Besan (Gram Flour)",
    price: 90,
    unit: "1kg pack",
    image: "/assets/generated/product-atta.dim_400x400.jpg",
    category: "Grocery Staples",
  },
  // Snacks & Packaged Food
  {
    id: "biscuits",
    name: "Parle-G Biscuits",
    price: 40,
    unit: "800g pack",
    image: "/assets/generated/product-biscuits.dim_400x400.jpg",
    category: "Snacks & Packaged Food",
  },
  {
    id: "chips",
    name: "Lay's Classic Chips",
    price: 20,
    unit: "pack",
    image: "/assets/generated/product-chips.dim_400x400.jpg",
    category: "Snacks & Packaged Food",
  },
  {
    id: "namkeen",
    name: "Haldiram's Bhujia",
    price: 80,
    unit: "400g pack",
    image: "/assets/generated/product-namkeen.dim_400x400.jpg",
    category: "Snacks & Packaged Food",
  },
  {
    id: "kurkure",
    name: "Kurkure Masala Munch",
    price: 20,
    unit: "pack",
    image: "/assets/generated/product-chips.dim_400x400.jpg",
    category: "Snacks & Packaged Food",
  },
  {
    id: "aloo-bhujia",
    name: "Haldiram's Aloo Bhujia",
    price: 85,
    unit: "400g pack",
    image: "/assets/generated/product-namkeen.dim_400x400.jpg",
    category: "Snacks & Packaged Food",
  },
  {
    id: "monaco",
    name: "Monaco Biscuits",
    price: 30,
    unit: "200g pack",
    image: "/assets/generated/product-biscuits.dim_400x400.jpg",
    category: "Snacks & Packaged Food",
  },
  {
    id: "dark-fantasy",
    name: "Dark Fantasy Choco Fills",
    price: 30,
    unit: "75g pack",
    image: "/assets/generated/product-biscuits.dim_400x400.jpg",
    category: "Snacks & Packaged Food",
  },
  {
    id: "too-yumm",
    name: "Too Yumm Veggie Sticks",
    price: 20,
    unit: "45g pack",
    image: "/assets/generated/product-chips.dim_400x400.jpg",
    category: "Snacks & Packaged Food",
  },
  {
    id: "maggi",
    name: "Maggi Noodles 2-Minute",
    price: 60,
    unit: "4-pack",
    image: "/assets/generated/product-namkeen.dim_400x400.jpg",
    category: "Snacks & Packaged Food",
  },
  {
    id: "farmlite",
    name: "Sunfeast Farmlite Digestive",
    price: 45,
    unit: "200g pack",
    image: "/assets/generated/product-biscuits.dim_400x400.jpg",
    category: "Snacks & Packaged Food",
  },
  // Beverages
  {
    id: "tea",
    name: "Tata Tea Premium",
    price: 180,
    unit: "500g box",
    image: "/assets/generated/product-tea.dim_400x400.jpg",
    category: "Beverages",
  },
  {
    id: "coffee",
    name: "Nescafe Classic",
    price: 220,
    unit: "100g jar",
    image: "/assets/generated/product-coffee.dim_400x400.jpg",
    category: "Beverages",
  },
  {
    id: "juice",
    name: "Real Mango Juice",
    price: 90,
    unit: "1L pack",
    image: "/assets/generated/product-juice.dim_400x400.jpg",
    category: "Beverages",
  },
  {
    id: "colddrink",
    name: "Coca-Cola",
    price: 40,
    unit: "600ml bottle",
    image: "/assets/generated/product-colddrink.dim_400x400.jpg",
    category: "Beverages",
  },
  {
    id: "bru-coffee",
    name: "Bru Instant Coffee",
    price: 90,
    unit: "50g pack",
    image: "/assets/generated/product-coffee.dim_400x400.jpg",
    category: "Beverages",
  },
  {
    id: "red-label",
    name: "Red Label Tea",
    price: 210,
    unit: "500g box",
    image: "/assets/generated/product-tea.dim_400x400.jpg",
    category: "Beverages",
  },
  {
    id: "tropicana",
    name: "Tropicana Orange Juice",
    price: 120,
    unit: "1L carton",
    image: "/assets/generated/product-juice.dim_400x400.jpg",
    category: "Beverages",
  },
  {
    id: "sprite",
    name: "Sprite",
    price: 40,
    unit: "600ml bottle",
    image: "/assets/generated/product-colddrink.dim_400x400.jpg",
    category: "Beverages",
  },
  {
    id: "thumbs-up",
    name: "Thums Up",
    price: 40,
    unit: "600ml bottle",
    image: "/assets/generated/product-colddrink.dim_400x400.jpg",
    category: "Beverages",
  },
  {
    id: "horlicks",
    name: "Horlicks Chocolate",
    price: 230,
    unit: "400g jar",
    image: "/assets/generated/product-coffee.dim_400x400.jpg",
    category: "Beverages",
  },
  // Personal Care
  {
    id: "soap",
    name: "Dettol Soap",
    price: 45,
    unit: "75g bar",
    image: "/assets/generated/product-soap.dim_400x400.jpg",
    category: "Personal Care",
  },
  {
    id: "shampoo",
    name: "Head & Shoulders Shampoo",
    price: 280,
    unit: "340ml bottle",
    image: "/assets/generated/product-shampoo.dim_400x400.jpg",
    category: "Personal Care",
  },
  {
    id: "toothpaste",
    name: "Colgate Toothpaste",
    price: 75,
    unit: "200g tube",
    image: "/assets/generated/product-toothpaste.dim_400x400.jpg",
    category: "Personal Care",
  },
  {
    id: "lux-bodywash",
    name: "Lux Body Wash",
    price: 130,
    unit: "200ml bottle",
    image: "/assets/generated/product-soap.dim_400x400.jpg",
    category: "Personal Care",
  },
  {
    id: "dove-shampoo",
    name: "Dove Shampoo",
    price: 290,
    unit: "340ml bottle",
    image: "/assets/generated/product-shampoo.dim_400x400.jpg",
    category: "Personal Care",
  },
  {
    id: "pepsodent",
    name: "Pepsodent Toothpaste",
    price: 70,
    unit: "200g tube",
    image: "/assets/generated/product-toothpaste.dim_400x400.jpg",
    category: "Personal Care",
  },
  {
    id: "vatika-oil",
    name: "Dabur Vatika Hair Oil",
    price: 180,
    unit: "300ml bottle",
    image: "/assets/generated/product-shampoo.dim_400x400.jpg",
    category: "Personal Care",
  },
  {
    id: "nivea-lotion",
    name: "Nivea Body Lotion",
    price: 170,
    unit: "200ml bottle",
    image: "/assets/generated/product-soap.dim_400x400.jpg",
    category: "Personal Care",
  },
  {
    id: "gillette-gel",
    name: "Gillette Shaving Gel",
    price: 165,
    unit: "200ml can",
    image: "/assets/generated/product-soap.dim_400x400.jpg",
    category: "Personal Care",
  },
  {
    id: "oral-b",
    name: "Oral-B Toothbrush",
    price: 55,
    unit: "medium bristle",
    image: "/assets/generated/product-toothpaste.dim_400x400.jpg",
    category: "Personal Care",
  },
  // Household Items
  {
    id: "detergent",
    name: "Surf Excel Detergent",
    price: 125,
    unit: "1kg box",
    image: "/assets/generated/product-detergent.dim_400x400.jpg",
    category: "Household Items",
  },
  {
    id: "cleaner",
    name: "Colin Glass Cleaner",
    price: 110,
    unit: "500ml bottle",
    image: "/assets/generated/product-cleaner.dim_400x400.jpg",
    category: "Household Items",
  },
  {
    id: "vim-bar",
    name: "Vim Dishwash Bar",
    price: 30,
    unit: "200g bar",
    image: "/assets/generated/product-cleaner.dim_400x400.jpg",
    category: "Household Items",
  },
  {
    id: "harpic",
    name: "Harpic Toilet Cleaner",
    price: 110,
    unit: "500ml bottle",
    image: "/assets/generated/product-cleaner.dim_400x400.jpg",
    category: "Household Items",
  },
  {
    id: "ariel",
    name: "Ariel Matic Detergent",
    price: 250,
    unit: "1kg box",
    image: "/assets/generated/product-detergent.dim_400x400.jpg",
    category: "Household Items",
  },
  {
    id: "odonil",
    name: "Odonil Air Freshener",
    price: 60,
    unit: "50g block",
    image: "/assets/generated/product-cleaner.dim_400x400.jpg",
    category: "Household Items",
  },
  {
    id: "scotch-brite",
    name: "Scotch-Brite Scrub Pad",
    price: 45,
    unit: "pack of 2",
    image: "/assets/generated/product-cleaner.dim_400x400.jpg",
    category: "Household Items",
  },
  {
    id: "lizol",
    name: "Lizol Floor Cleaner",
    price: 120,
    unit: "500ml bottle",
    image: "/assets/generated/product-cleaner.dim_400x400.jpg",
    category: "Household Items",
  },
  {
    id: "good-knight",
    name: "Good Knight Mosquito Coils",
    price: 40,
    unit: "10 coils",
    image: "/assets/generated/product-cleaner.dim_400x400.jpg",
    category: "Household Items",
  },
  {
    id: "pril",
    name: "Pril Dishwash Liquid",
    price: 90,
    unit: "500ml bottle",
    image: "/assets/generated/product-cleaner.dim_400x400.jpg",
    category: "Household Items",
  },
];

const FEATURED_IDS = ["atta", "tea", "biscuits", "soap", "detergent", "chips"];

const CATEGORIES = [
  "Grocery Staples",
  "Snacks & Packaged Food",
  "Beverages",
  "Personal Care",
  "Household Items",
];

const CATEGORY_ICONS: Record<string, string> = {
  "Grocery Staples": "🌾",
  "Snacks & Packaged Food": "🍿",
  Beverages: "☕",
  "Personal Care": "🧴",
  "Household Items": "🧹",
};

const WHATSAPP_NUMBER = "919876543210";

// ==================== Hooks ====================
function useScrollObserver(
  ref: React.RefObject<Element | null>,
  threshold = 0.1,
) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [ref, threshold]);
  return visible;
}

// ==================== Cart Logic ====================
function buildWhatsAppMessage(items: CartItem[]): string {
  const lines = items
    .map(
      (item, i) =>
        `${i + 1}. ${item.name} × ${item.quantity} = ₹${item.price * item.quantity}`,
    )
    .join("\n");
  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  return `Hello Urban Basket! 🛒\n\nI would like to order the following items:\n\n${lines}\n\nOrder Total: ₹${total}\n\nMy Delivery Address: [Please fill your address here]\n\nThank you!`;
}

// ==================== Components ====================

function Navbar({
  cartCount,
  onCartOpen,
}: { cartCount: number; onCartOpen: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cartBounce, setCartBounce] = useState(false);
  const prevCount = useRef(cartCount);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (cartCount > prevCount.current) {
      setCartBounce(true);
      setTimeout(() => setCartBounce(false), 600);
    }
    prevCount.current = cartCount;
  }, [cartCount]);

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "Categories", href: "#categories" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "py-2 bg-white/85 backdrop-blur-md shadow-md"
          : "py-4 bg-white/60 backdrop-blur-sm"
      }`}
      data-ocid="navbar.panel"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-2 flex-shrink-0">
          <img
            src="/assets/generated/urban-basket-logo-transparent.dim_200x60.png"
            alt="Urban Basket"
            className={`transition-all duration-300 ${scrolled ? "h-8" : "h-10"}`}
          />
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-foreground/80 hover:text-brand-green transition-colors"
              data-ocid={`nav.${link.label.toLowerCase()}.link`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Cart + WhatsApp */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onCartOpen}
            className={`relative p-2 rounded-full hover:bg-brand-green-light transition-colors ${
              cartBounce ? "animate-cartBounce" : ""
            }`}
            data-ocid="navbar.cart.button"
          >
            <ShoppingCart className="w-5 h-5 text-foreground" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-red-500 text-white text-xs flex items-center justify-center font-bold">
                {cartCount}
              </span>
            )}
          </button>

          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-2 bg-brand-green text-white text-sm font-semibold px-4 py-2 rounded-full hover:bg-brand-green-dark transition-colors"
            data-ocid="navbar.whatsapp.button"
          >
            <MessageCircle className="w-4 h-4" />
            WhatsApp
          </a>

          {/* Mobile hamburger */}
          <button
            type="button"
            className="md:hidden p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            data-ocid="navbar.menu.toggle"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-md border-t border-border px-4 py-4 flex flex-col gap-3">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-foreground py-2 border-b border-border/50"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-brand-green text-white text-sm font-semibold px-4 py-3 rounded-full mt-2"
          >
            <MessageCircle className="w-4 h-4" />
            Order on WhatsApp
          </a>
        </div>
      )}
    </header>
  );
}

function HeroSection({ onShopNow }: { onShopNow: () => void }) {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
      data-ocid="hero.section"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('/assets/generated/hero-store-shelf.dim_1400x700.jpg')",
        }}
      />
      {/* Gradient overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to right, rgba(10,18,12,0.95) 0%, rgba(20,35,25,0.80) 45%, rgba(10,18,12,0.25) 100%)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-28 pb-20 w-full">
        <div className="max-w-xl">
          {/* Badge pill */}
          <div
            className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/25 rounded-full px-4 py-1.5 mb-7"
            style={{ animation: "fadeInUp 0.6s ease 0.1s both" }}
          >
            <Star className="w-3.5 h-3.5 text-green-400" />
            <span className="text-white/90 text-xs font-medium tracking-wider uppercase">
              Your Local Store, Delivered
            </span>
          </div>

          {/* Main heading */}
          <h1
            className="text-white font-black tracking-tight leading-tight mb-6"
            style={{
              fontSize: "clamp(2.5rem, 5vw, 3.5rem)",
              lineHeight: 1.1,
              animation: "fadeInUp 0.7s ease 0.2s both",
            }}
          >
            Your Daily Essentials,
            <br />
            Delivered via
            <br />
            <span className="text-green-400">WhatsApp.</span>
          </h1>

          {/* Subheading */}
          <p
            className="text-white/80 text-lg leading-relaxed mb-9"
            style={{ animation: "fadeInUp 0.7s ease 0.4s both" }}
          >
            Browse our wide selection of daily essentials. Add to cart and place
            your order in seconds — no app, no login needed.
          </p>

          {/* CTA buttons */}
          <div
            className="flex flex-wrap gap-4"
            style={{ animation: "fadeInUp 0.7s ease 0.6s both" }}
          >
            <button
              type="button"
              onClick={onShopNow}
              className="animate-pulseGlow flex items-center gap-2 bg-brand-green text-white font-bold px-8 py-4 rounded-full text-base hover:bg-brand-green-dark active:scale-95 transition-all shadow-lg shadow-green-900/40"
              data-ocid="hero.shopnow.button"
            >
              Shop Now
              <ChevronRight className="w-4 h-4" />
            </button>
            <a
              href="#how-it-works"
              className="flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/30 text-white font-semibold px-8 py-4 rounded-full text-base hover:bg-white/20 transition-all"
              data-ocid="hero.howitworks.button"
            >
              How It Works
            </a>
          </div>

          {/* Social proof */}
          <div
            className="mt-10 flex items-center gap-6"
            style={{ animation: "fadeInUp 0.7s ease 0.8s both" }}
          >
            <div className="flex -space-x-2">
              {["🧑", "👩", "👨", "🧑_2"].map((emoji) => (
                <div
                  key={emoji}
                  className="w-8 h-8 rounded-full bg-brand-green border-2 border-white flex items-center justify-center text-sm"
                >
                  {emoji}
                </div>
              ))}
            </div>
            <p className="text-white/70 text-sm">
              <span className="text-white font-semibold">500+</span> happy
              customers in your area
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function CategoryChips({
  active,
  onSelect,
}: { active: string | null; onSelect: (cat: string | null) => void }) {
  return (
    <div className="bg-background border-b border-border sticky top-[64px] z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3">
        <div className="flex gap-3 overflow-x-auto scrollbar-hide">
          {CATEGORIES.map((cat) => (
            <button
              type="button"
              key={cat}
              onClick={() => onSelect(active === cat ? null : cat)}
              className={`flex-shrink-0 flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-medium transition-all ${
                active === cat
                  ? "bg-brand-green text-white border-brand-green shadow-md"
                  : "bg-white/60 backdrop-blur-sm border-border text-foreground/70 hover:border-brand-green hover:text-brand-green"
              }`}
              data-ocid={`category.${cat.toLowerCase().replace(/[^a-z0-9]/g, "-")}.tab`}
            >
              <span>{CATEGORY_ICONS[cat]}</span>
              <span>{cat}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function ProductCard({
  product,
  cartItem,
  onAdd,
  onIncrement,
  onDecrement,
  staggerIndex,
}: {
  product: Product;
  cartItem?: CartItem;
  onAdd: (p: Product) => void;
  onIncrement: (id: string) => void;
  onDecrement: (id: string) => void;
  staggerIndex: number;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className={`animate-on-scroll stagger-${Math.min(staggerIndex + 1, 8)} bg-white rounded-2xl shadow-card hover:shadow-card-hover transition-all duration-300 overflow-hidden group ${
        hovered ? "scale-[1.02]" : "scale-100"
      }`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      data-ocid={`product.item.${staggerIndex + 1}`}
    >
      <div className="aspect-square overflow-hidden bg-gray-50">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className={`w-full h-full object-cover transition-transform duration-300 ${hovered ? "scale-105" : "scale-100"}`}
        />
      </div>
      <div className="p-4">
        <h3 className="text-sm font-semibold text-foreground leading-tight mb-1">
          {product.name}
        </h3>
        <div className="flex items-baseline gap-1 mb-3">
          <span className="text-base font-bold text-brand-green">
            ₹{product.price}
          </span>
          <span className="text-xs text-muted-foreground">
            / {product.unit}
          </span>
        </div>

        {cartItem ? (
          <div className="flex items-center justify-between bg-brand-green-light rounded-full px-2 py-1">
            <button
              type="button"
              onClick={() => onDecrement(product.id)}
              className="w-7 h-7 rounded-full bg-white shadow-sm flex items-center justify-center hover:bg-red-50 transition-colors active:scale-90"
              data-ocid={`product.minus.${staggerIndex + 1}`}
            >
              <Minus className="w-3.5 h-3.5 text-red-500" />
            </button>
            <span className="font-bold text-sm text-brand-green min-w-[1.5rem] text-center">
              {cartItem.quantity}
            </span>
            <button
              type="button"
              onClick={() => onIncrement(product.id)}
              className="w-7 h-7 rounded-full bg-brand-green shadow-sm flex items-center justify-center hover:bg-brand-green-dark transition-colors active:scale-90"
              data-ocid={`product.plus.${staggerIndex + 1}`}
            >
              <Plus className="w-3.5 h-3.5 text-white" />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => onAdd(product)}
            className="w-full bg-brand-green text-white text-sm font-semibold py-2.5 rounded-full hover:bg-brand-green-dark active:scale-95 transition-all"
            data-ocid={`product.add.${staggerIndex + 1}`}
          >
            Add to Cart
          </button>
        )}
      </div>
    </div>
  );
}

function ProductsSection({
  activeCategory,
  cart,
  onAdd,
  onIncrement,
  onDecrement,
  onCategorySelect,
}: {
  activeCategory: string | null;
  cart: CartItem[];
  onAdd: (p: Product) => void;
  onIncrement: (id: string) => void;
  onDecrement: (id: string) => void;
  onCategorySelect: (cat: string | null) => void;
}) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const visible = useScrollObserver(sectionRef);

  const displayProducts =
    activeCategory === null
      ? PRODUCTS.filter((p) => FEATURED_IDS.includes(p.id))
      : PRODUCTS.filter((p) => p.category === activeCategory);

  const cartMap = new Map(cart.map((item) => [item.id, item]));

  const gridKey = activeCategory ?? "featured";

  return (
    <section
      id="categories"
      ref={sectionRef}
      className={`py-20 px-4 sm:px-6 max-w-7xl mx-auto transition-all ${visible ? "section-visible" : ""}`}
      data-ocid="products.section"
    >
      {/* Section Header */}
      <div className="mb-10 animate-on-scroll">
        {activeCategory === null ? (
          <div className="text-center">
            <h2 className="text-3xl font-black text-foreground mb-2">
              Featured Products
            </h2>
            <p className="text-muted-foreground mb-6">
              Handpicked essentials just for you — select a category to explore
              more.
            </p>
            {/* Category quick-pick tiles */}
            <div className="flex flex-wrap justify-center gap-3 mt-4">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => onCategorySelect(cat)}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-border bg-white hover:border-brand-green hover:text-brand-green text-sm font-medium transition-all shadow-sm"
                  data-ocid={`featured.${cat.toLowerCase().replace(/[^a-z0-9]/g, "-")}.button`}
                >
                  <span>{CATEGORY_ICONS[cat]}</span>
                  <span>{cat}</span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-3 mb-1">
                <span className="text-3xl">
                  {CATEGORY_ICONS[activeCategory]}
                </span>
                <h2 className="text-3xl font-black text-foreground">
                  {activeCategory}
                </h2>
              </div>
              <p className="text-muted-foreground ml-12">
                {displayProducts.length} products available
              </p>
            </div>
            <button
              type="button"
              onClick={() => onCategorySelect(null)}
              className="flex items-center gap-1.5 text-sm font-medium text-brand-green hover:text-brand-green-dark transition-colors bg-brand-green-light px-4 py-2 rounded-full"
              data-ocid="products.back.button"
            >
              <ChevronLeft className="w-4 h-4" />
              All
            </button>
          </div>
        )}
      </div>

      {/* Product Grid with entrance animation keyed to category */}
      <div
        key={gridKey}
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 category-grid-enter"
      >
        {displayProducts.map((product, i) => (
          <ProductCard
            key={product.id}
            product={product}
            cartItem={cartMap.get(product.id)}
            onAdd={onAdd}
            onIncrement={onIncrement}
            onDecrement={onDecrement}
            staggerIndex={i}
          />
        ))}
      </div>

      {displayProducts.length === 0 && (
        <div
          className="text-center py-20 text-muted-foreground"
          data-ocid="products.empty_state"
        >
          <Package className="w-12 h-12 mx-auto mb-3 opacity-30" />
          <p>No products in this category</p>
        </div>
      )}
    </section>
  );
}

function HowItWorksSection() {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useScrollObserver(ref);

  const steps = [
    {
      icon: "🛍️",
      number: "01",
      title: "Browse Products",
      desc: "Explore our wide range of daily essentials — groceries, snacks, beverages, and more.",
    },
    {
      icon: "🛒",
      number: "02",
      title: "Add to Cart",
      desc: "Select your items and quantities. Your cart is ready in seconds — no registration needed.",
    },
    {
      icon: "💬",
      number: "03",
      title: "Order via WhatsApp",
      desc: "Tap 'Place Order on WhatsApp'. Your order details are pre-filled — just confirm and send!",
    },
  ];

  return (
    <section
      id="how-it-works"
      ref={ref}
      className={`py-20 transition-all ${visible ? "section-visible" : ""}`}
      style={{ background: "linear-gradient(135deg, #101412, #1D2A20)" }}
      data-ocid="howitworks.section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12 animate-on-scroll">
          <h2 className="text-3xl font-black text-white mb-2">How It Works</h2>
          <p className="text-white/50">Ordering is as simple as 1-2-3</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {steps.map((step, i) => (
            <div
              key={step.number}
              className={`animate-on-scroll stagger-${i + 2} bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 hover:translate-y-[-2px] transition-all`}
            >
              <div className="text-4xl mb-4">{step.icon}</div>
              <div className="text-brand-green font-black text-5xl opacity-20 leading-none mb-3">
                {step.number}
              </div>
              <h3 className="text-white font-bold text-xl mb-3">
                {step.title}
              </h3>
              <p className="text-white/60 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyChooseUsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useScrollObserver(ref);

  const benefits = [
    {
      icon: <Truck className="w-7 h-7" />,
      title: "Fast Delivery",
      desc: "Same-day delivery to your doorstep within your local area.",
    },
    {
      icon: <Shield className="w-7 h-7" />,
      title: "Quality Products",
      desc: "Only trusted brands and fresh stock — guaranteed quality.",
    },
    {
      icon: <MessageCircle className="w-7 h-7" />,
      title: "Easy Ordering",
      desc: "No app downloads, no sign-ups. Just WhatsApp and done.",
    },
    {
      icon: <Zap className="w-7 h-7" />,
      title: "Great Prices",
      desc: "Competitive local pricing with no hidden charges or markups.",
    },
  ];

  return (
    <section
      id="about"
      ref={ref}
      className={`py-20 px-4 sm:px-6 max-w-7xl mx-auto transition-all ${visible ? "section-visible" : ""}`}
      data-ocid="about.section"
    >
      <div className="text-center mb-12 animate-on-scroll">
        <h2 className="text-3xl font-black text-foreground mb-2">
          Why Choose Us?
        </h2>
        <p className="text-muted-foreground">
          Trusted by hundreds of local families
        </p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {benefits.map((b, i) => (
          <div
            key={b.title}
            className={`animate-on-scroll stagger-${i + 2} bg-white rounded-2xl p-6 shadow-card hover:shadow-card-hover hover:translate-y-[-2px] transition-all border border-border`}
          >
            <div className="w-14 h-14 rounded-2xl bg-brand-green-light flex items-center justify-center text-brand-green mb-5">
              {b.icon}
            </div>
            <h3 className="text-base font-bold text-foreground mb-2">
              {b.title}
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {b.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

function WhatsAppCTAStrip() {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useScrollObserver(ref);

  return (
    <section
      ref={ref}
      className={`py-20 px-4 sm:px-6 transition-all ${visible ? "section-visible" : ""}`}
      style={{
        background: "linear-gradient(135deg, #1D2A20, #2F8F4E, #1D2A20)",
      }}
      data-ocid="cta.section"
    >
      <div className="max-w-3xl mx-auto text-center animate-on-scroll">
        <div className="text-5xl mb-6 animate-float inline-block">💬</div>
        <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
          Ready to Order?
        </h2>
        <p className="text-white/70 text-lg mb-8">
          Place your order in 60 seconds via WhatsApp. No app, no hassle.
        </p>
        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 bg-white text-brand-green font-bold px-8 py-4 rounded-full text-lg hover:bg-green-50 active:scale-95 transition-all shadow-lg"
          data-ocid="cta.whatsapp.button"
        >
          <MessageCircle className="w-6 h-6" />
          Order on WhatsApp Now
        </a>
      </div>
    </section>
  );
}

function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer
      id="contact"
      className="py-12 px-4 sm:px-6"
      style={{ background: "#101412" }}
      data-ocid="footer.section"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <img
              src="/assets/generated/urban-basket-logo-transparent.dim_200x60.png"
              alt="Urban Basket"
              className="h-10 mb-4 brightness-200"
            />
            <p className="text-white/50 text-sm leading-relaxed max-w-sm">
              Your trusted neighbourhood store — delivering quality essentials
              right to your doorstep via WhatsApp.
            </p>
            <div className="flex gap-3 mt-5">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-brand-green text-white text-sm font-semibold px-4 py-2 rounded-full hover:bg-brand-green-dark transition-colors"
              >
                <MessageCircle className="w-4 h-4" /> WhatsApp Us
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {["Home", "Categories", "About", "Contact"].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-white/50 text-sm hover:text-white transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-white/50 text-sm">
                <MapPin className="w-4 h-4 mt-0.5 text-brand-green flex-shrink-0" />
                123, Green Market Lane,
                <br />
                Your City — 400001
              </li>
              <li className="flex items-center gap-2 text-white/50 text-sm">
                <Phone className="w-4 h-4 text-brand-green flex-shrink-0" />
                +91 98765 43210
              </li>
              <li className="flex items-center gap-2 text-white/50 text-sm">
                <MessageCircle className="w-4 h-4 text-brand-green flex-shrink-0" />
                wa.me/919876543210
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-white/30 text-sm">
            © {year} Urban Basket. All rights reserved.
          </p>
          <p className="text-white/30 text-sm">
            Built with <Heart className="w-3.5 h-3.5 inline text-red-400" />{" "}
            using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white/60 transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

function CartPanel({
  open,
  cart,
  onClose,
  onIncrement,
  onDecrement,
  onRemove,
}: {
  open: boolean;
  cart: CartItem[];
  onClose: () => void;
  onIncrement: (id: string) => void;
  onDecrement: (id: string) => void;
  onRemove: (id: string) => void;
}) {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleWhatsApp = useCallback(() => {
    if (cart.length === 0) return;
    const msg = buildWhatsAppMessage(cart);
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`,
      "_blank",
    );
  }, [cart]);

  return (
    <>
      {/* Backdrop */}
      {open && (
        <div
          role="button"
          tabIndex={0}
          className="fixed inset-0 bg-black/40 z-50 backdrop-blur-sm"
          onClick={onClose}
          onKeyDown={(e) => e.key === "Escape" && onClose()}
          data-ocid="cart.modal"
        />
      )}
      {/* Panel */}
      <div
        className={`fixed top-0 right-0 h-full w-full sm:w-96 bg-white z-50 shadow-2xl rounded-l-2xl flex flex-col transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
        data-ocid="cart.panel"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-border">
          <div className="flex items-center gap-3">
            <ShoppingCart className="w-5 h-5 text-brand-green" />
            <h2 className="text-lg font-bold text-foreground">Your Cart</h2>
            {cart.length > 0 && (
              <span className="bg-brand-green text-white text-xs font-bold px-2 py-0.5 rounded-full">
                {cart.reduce((s, i) => s + i.quantity, 0)}
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full hover:bg-muted transition-colors"
            data-ocid="cart.close_button"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
          {cart.length === 0 ? (
            <div
              className="flex flex-col items-center justify-center h-full text-center py-20"
              data-ocid="cart.empty_state"
            >
              <ShoppingCart className="w-16 h-16 text-muted-foreground/30 mb-4" />
              <p className="font-semibold text-foreground">
                Your cart is empty
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                Add products to get started
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 bg-brand-green text-white font-semibold px-6 py-2.5 rounded-full text-sm hover:bg-brand-green-dark transition-colors"
              >
                Browse Products
              </button>
            </div>
          ) : (
            cart.map((item, i) => (
              <div
                key={item.id}
                className="flex items-center gap-3 bg-muted/50 rounded-xl p-3"
                data-ocid={`cart.item.${i + 1}`}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-14 h-14 rounded-lg object-cover flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-foreground leading-tight truncate">
                    {item.name}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    ₹{item.price} / {item.unit}
                  </p>
                  <p className="text-sm font-bold text-brand-green mt-1">
                    ₹{item.price * item.quantity}
                  </p>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onRemove(item.id)}
                    className="text-red-400 hover:text-red-600 transition-colors"
                    data-ocid={`cart.delete_button.${i + 1}`}
                  >
                    <X className="w-4 h-4" />
                  </button>
                  <div className="flex items-center gap-1 bg-white rounded-full shadow-xs border border-border">
                    <button
                      type="button"
                      onClick={() => onDecrement(item.id)}
                      className="w-6 h-6 flex items-center justify-center text-muted-foreground hover:text-red-500 transition-colors"
                      data-ocid={`cart.minus.${i + 1}`}
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="text-sm font-bold text-foreground w-5 text-center">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => onIncrement(item.id)}
                      className="w-6 h-6 flex items-center justify-center text-brand-green hover:text-brand-green-dark transition-colors"
                      data-ocid={`cart.plus.${i + 1}`}
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="border-t border-border px-6 py-5 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Total Amount</span>
              <span className="text-xl font-black text-foreground">
                ₹{total}
              </span>
            </div>
            <button
              type="button"
              onClick={handleWhatsApp}
              className="w-full flex items-center justify-center gap-3 bg-brand-green text-white font-bold py-4 rounded-full text-base hover:bg-brand-green-dark active:scale-95 transition-all"
              data-ocid="cart.whatsapp.button"
            >
              <MessageCircle className="w-5 h-5" />
              Place Order on WhatsApp
            </button>
            <p className="text-xs text-center text-muted-foreground">
              Your order details will be pre-filled in WhatsApp
            </p>
          </div>
        )}
      </div>
    </>
  );
}

// ==================== Main App ====================
export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const cartCount = cart.reduce((s, i) => s + i.quantity, 0);

  const handleAdd = useCallback((product: Product) => {
    setCart((prev) => {
      const exists = prev.find((i) => i.id === product.id);
      if (exists)
        return prev.map((i) =>
          i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i,
        );
      return [...prev, { ...product, quantity: 1 }];
    });
  }, []);

  const handleIncrement = useCallback((id: string) => {
    setCart((prev) =>
      prev.map((i) => (i.id === id ? { ...i, quantity: i.quantity + 1 } : i)),
    );
  }, []);

  const handleDecrement = useCallback((id: string) => {
    setCart((prev) => {
      const item = prev.find((i) => i.id === id);
      if (!item) return prev;
      if (item.quantity <= 1) return prev.filter((i) => i.id !== id);
      return prev.map((i) =>
        i.id === id ? { ...i, quantity: i.quantity - 1 } : i,
      );
    });
  }, []);

  const handleRemove = useCallback((id: string) => {
    setCart((prev) => prev.filter((i) => i.id !== id));
  }, []);

  const handleCategorySelect = (cat: string | null) => {
    setActiveCategory(cat);
    document
      .getElementById("categories")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  const handleShopNow = () => {
    document
      .getElementById("categories")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background">
      <style>{`
        @keyframes categoryEnter {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .category-grid-enter {
          animation: categoryEnter 0.35s ease both;
        }
      `}</style>

      <Navbar cartCount={cartCount} onCartOpen={() => setCartOpen(true)} />

      <main>
        <HeroSection onShopNow={handleShopNow} />

        <CategoryChips
          active={activeCategory}
          onSelect={handleCategorySelect}
        />

        <ProductsSection
          activeCategory={activeCategory}
          cart={cart}
          onAdd={handleAdd}
          onIncrement={handleIncrement}
          onDecrement={handleDecrement}
          onCategorySelect={handleCategorySelect}
        />

        <HowItWorksSection />
        <WhyChooseUsSection />
        <WhatsAppCTAStrip />
      </main>

      <Footer />

      {/* Cart Panel */}
      <CartPanel
        open={cartOpen}
        cart={cart}
        onClose={() => setCartOpen(false)}
        onIncrement={handleIncrement}
        onDecrement={handleDecrement}
        onRemove={handleRemove}
      />

      {/* Floating WhatsApp Help */}
      <a
        href={`https://wa.me/${WHATSAPP_NUMBER}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-24 right-6 z-40 flex items-center gap-2 bg-brand-green text-white text-sm font-semibold pl-3 pr-4 py-2.5 rounded-full shadow-lg animate-pulseGlow hover:bg-brand-green-dark transition-colors"
        data-ocid="whatsapp.help.button"
      >
        <MessageCircle className="w-5 h-5" />
        Need Help?
      </a>

      {/* Floating Cart */}
      <button
        type="button"
        onClick={() => setCartOpen(true)}
        className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-brand-green text-white shadow-lg flex items-center justify-center hover:bg-brand-green-dark transition-colors"
        data-ocid="floating.cart.button"
      >
        <ShoppingCart className="w-6 h-6" />
        {cartCount > 0 && (
          <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-red-500 text-white text-xs flex items-center justify-center font-bold">
            {cartCount}
          </span>
        )}
      </button>

      {/* Hidden icons to prevent tree-shake */}
      <div className="hidden">
        <CheckCircle className="w-4 h-4" />
        <Star className="w-4 h-4" />
      </div>
    </div>
  );
}
