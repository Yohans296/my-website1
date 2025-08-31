import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BadgeCheck, ShoppingCart, Search, Filter, Star, MapPin, Clock, X, Plus, Minus, Apple, CreditCard, Truck, LogIn, LogOut, UserPlus, Home, LayoutGrid, PackageSearch, Settings, ChevronRight, ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";

/**
 * Gronur-Inspired Grocery Web App
 * Single-file React component with Tailwind + shadcn/ui
 * -----------------------------------------------------
 * Notes:
 * - This is a front-end demo (no backend). Replace mock data / handlers with your APIs.
 * - Palette focuses on slate/navy + white with a warm yellow accent to echo the reference.
 * - Mobile-first layout with a sticky bottom nav; expands gracefully to desktop.
 */

const CATEGORIES = [
  { id: "fruits", name: "Fruits" },
  { id: "fastfood", name: "Fast-food" },
  { id: "vegetables", name: "Vegetables" },
  { id: "drinks", name: "Cold drinks" },
];

const PRODUCTS = [
  {
    id: "orange",
    name: "Orange",
    price: 12.75,
    rating: 4.6,
    img: "https://images.unsplash.com/photo-1582979512210-99b6a53386f9?q=80&w=1200&auto=format&fit=crop",
    category: "fruits",
    desc: "Fresh and juicy seedless oranges, perfect for juice and snacks.",
  },
  {
    id: "strawberry",
    name: "Strawberry",
    price: 9.25,
    rating: 4.8,
    img: "https://images.unsplash.com/photo-1437750769465-301382cdf094?q=80&w=1200&auto=format&fit=crop",
    category: "fruits",
    desc: "Sweet strawberries grown hydroponically for a clean bite.",
  },
  {
    id: "apple",
    name: "Apple",
    price: 10.45,
    rating: 4.5,
    img: "https://images.unsplash.com/photo-1570913149827-d2ac84ab3f9a?q=80&w=1200&auto=format&fit=crop",
    category: "fruits",
    desc: "Crisp red apples, great for salads and snacks.",
  },
  {
    id: "watermelon",
    name: "Watermelon",
    price: 22.8,
    rating: 4.7,
    img: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=1200&auto=format&fit=crop",
    category: "fruits",
    desc: "Seedless watermelon with deep red flesh and a refreshing bite.",
  },
  {
    id: "capsicum",
    name: "Capsicum",
    price: 6.25,
    rating: 4.4,
    img: "https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?q=80&w=1200&auto=format&fit=crop",
    category: "vegetables",
    desc: "Colorful bell peppers ideal for stir-fries and salads.",
  },
  {
    id: "dragonfruit",
    name: "Dragon Fruit",
    price: 16.35,
    rating: 4.6,
    img: "https://images.unsplash.com/photo-1607301405390-9585eeb0e2ae?q=80&w=1200&auto=format&fit=crop",
    category: "fruits",
    desc: "Vibrant dragon fruit with mildly sweet flesh and crunchy seeds.",
  },
  {
    id: "lemon",
    name: "Lemon",
    price: 7.15,
    rating: 4.3,
    img: "https://images.unsplash.com/photo-1517263904808-5dc91e3e7044?q=80&w=1200&auto=format&fit=crop",
    category: "fruits",
    desc: "Fragrant lemons with high juice content for cooking and drinks.",
  },
];

function currency(n) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(n);
}

const Brand = () => (
  <div className="flex items-center gap-2">
    <div className="h-9 w-9 rounded-2xl bg-slate-900 text-yellow-400 grid place-content-center shadow-inner">
      <Apple size={18} />
    </div>
    <span className="font-extrabold tracking-tight text-slate-900">Gronur</span>
  </div>
);

const TopBar = ({ onOpenAuth, onOpenCart }) => (
  <div className="sticky top-0 z-40 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60 border-b border-slate-100">
    <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
      <Brand />
      <div className="hidden md:flex items-center gap-2">
        <Button variant="ghost" className="gap-2" onClick={onOpenAuth}><LogIn className="h-4 w-4"/> Sign in</Button>
        <Button className="gap-2 bg-slate-900 hover:bg-slate-800"><ShoppingCart className="h-4 w-4"/> Cart</Button>
      </div>
      <Button className="md:hidden bg-slate-900 hover:bg-slate-800" onClick={onOpenCart}><ShoppingCart className="h-5 w-5"/></Button>
    </div>
  </div>
);

const BottomNav = ({ current, setCurrent }) => (
  <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-slate-900 text-white rounded-t-3xl shadow-2xl">
    <div className="grid grid-cols-4 text-center py-2 text-xs">
      <button onClick={() => setCurrent("home")} className={`grid place-items-center gap-1 ${current==='home'?'opacity-100':'opacity-70'}`}>
        <Home className="h-5 w-5"/>Home
      </button>
      <button onClick={() => setCurrent("catalog")} className={`grid place-items-center gap-1 ${current==='catalog'?'opacity-100':'opacity-70'}`}>
        <LayoutGrid className="h-5 w-5"/>Shop
      </button>
      <button onClick={() => setCurrent("orders")} className={`grid place-items-center gap-1 ${current==='orders'?'opacity-100':'opacity-70'}`}>
        <PackageSearch className="h-5 w-5"/>Orders
      </button>
      <button onClick={() => setCurrent("account")} className={`grid place-items-center gap-1 ${current==='account'?'opacity-100':'opacity-70'}`}>
        <Settings className="h-5 w-5"/>Settings
      </button>
    </div>
  </nav>
);

function ProductCard({ p, onOpen }) {
  return (
    <Card className="group border-0 ring-1 ring-slate-100 shadow-sm hover:shadow-md transition rounded-2xl overflow-hidden">
      <CardContent className="p-0">
        <div className="aspect-[4/3] overflow-hidden bg-slate-50">
          <img src={p.img} alt={p.name} className="h-full w-full object-cover group-hover:scale-105 transition" />
        </div>
        <div className="p-4">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="font-semibold text-slate-900 leading-tight">{p.name}</h3>
              <div className="flex items-center gap-1 text-yellow-500 text-xs">
                <Star className="h-4 w-4 fill-current"/> <span className="text-slate-600">{p.rating}</span>
              </div>
            </div>
            <span className="font-bold text-slate-900">{currency(p.price)}</span>
          </div>
          <div className="mt-4 flex gap-2">
            <Button className="bg-slate-900 hover:bg-slate-800 w-full" onClick={() => onOpen(p)}>
              <ShoppingCart className="h-4 w-4 mr-2"/> Add
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function DetailDrawer({ open, onClose, product, addToCart }) {
  const [qty, setQty] = useState(1);

  if (!product) return null;

  return (
    <AnimatePresence>
      {open && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-black/50 grid place-items-end md:place-items-center">
          <motion.div initial={{ y: 64 }} animate={{ y: 0 }} exit={{ y: 64 }} className="bg-white w-full md:w-[720px] rounded-t-3xl md:rounded-3xl overflow-hidden shadow-2xl">
            <div className="relative">
              <img src={product.img} alt={product.name} className="w-full h-64 object-cover" />
              <button onClick={onClose} className="absolute top-4 right-4 bg-white/90 rounded-full p-2 shadow"><X className="h-5 w-5"/></button>
            </div>
            <div className="p-6 grid md:grid-cols-3 gap-6">
              <div className="md:col-span-2">
                <h2 className="text-2xl font-bold text-slate-900">{product.name}</h2>
                <p className="mt-2 text-slate-600">{product.desc}</p>
                <div className="mt-4 flex items-center gap-2 text-sm">
                  <BadgeCheck className="h-4 w-4 text-emerald-600"/> Verified Farm Source
                </div>
                <div className="mt-6">
                  <h4 className="font-semibold mb-2">Reviews</h4>
                  <Card className="border-0 ring-1 ring-slate-100">
                    <CardContent className="p-4 text-sm text-slate-600">
                      "Great quality and super fresh!" — Victor Flexin
                    </CardContent>
                  </Card>
                </div>
              </div>
              <div className="md:col-span-1">
                <div className="p-4 bg-slate-50 rounded-2xl">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-600">Price</span>
                    <span className="font-bold">{currency(product.price)}</span>
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-slate-600">Quantity</span>
                    <div className="flex items-center gap-3">
                      <Button size="icon" variant="secondary" onClick={() => setQty(q => Math.max(1, q-1))}><Minus className="h-4 w-4"/></Button>
                      <span className="w-8 text-center font-semibold">{qty}</span>
                      <Button size="icon" onClick={() => setQty(q => q+1)}><Plus className="h-4 w-4"/></Button>
                    </div>
                  </div>
                  <Button className="mt-4 w-full bg-slate-900 hover:bg-slate-800" onClick={() => { addToCart(product, qty); onClose(); }}>
                    <ShoppingCart className="h-4 w-4 mr-2"/> Add to cart
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function FilterSheet({ filters, setFilters }) {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" className="gap-2"><Filter className="h-4 w-4"/> Filter</Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-[360px]">
        <SheetHeader>
          <SheetTitle>Filter products</SheetTitle>
        </SheetHeader>
        <div className="mt-6 space-y-8">
          <div>
            <Label className="mb-2 block">Price range</Label>
            <Slider defaultValue={[filters.priceMax]} max={50} step={1} onValueChange={(v)=>setFilters(f=>({...f, priceMax: v[0]}))} />
            <div className="mt-2 text-sm text-slate-600">Up to {currency(filters.priceMax)}</div>
          </div>
          <div>
            <Label className="mb-2 block">Category</Label>
            <RadioGroup value={filters.category} onValueChange={(v)=>setFilters(f=>({...f, category: v}))}>
              {CATEGORIES.map(c => (
                <div key={c.id} className="flex items-center gap-2 py-1">
                  <RadioGroupItem id={c.id} value={c.id} />
                  <Label htmlFor={c.id}>{c.name}</Label>
                </div>
              ))}
            </RadioGroup>
          </div>
          <div>
            <Label className="mb-2 block">Recently searched</Label>
            <div className="flex flex-wrap gap-2">
              {["fresh fruit","fresh vegetable","fast-food","cold drinks"].map(t => (
                <span key={t} className="text-xs bg-slate-100 px-3 py-1 rounded-full">{t}</span>
              ))}
            </div>
          </div>
          <Button className="w-full bg-slate-900 hover:bg-slate-800">Apply Now</Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}

function CartDrawer({ cart, setCart, open, setOpen }) {
  const total = cart.reduce((s,i)=>s + i.qty * i.price, 0);
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent side="right" className="w-full sm:max-w-md">
        <SheetHeader>
          <SheetTitle>Your Cart</SheetTitle>
        </SheetHeader>
        <div className="mt-6 space-y-4">
          {cart.length === 0 && <p className="text-slate-600">Your cart is empty.</p>}
          {cart.map(item => (
            <div key={item.id} className="flex items-center gap-4">
              <img src={item.img} alt="" className="h-16 w-16 rounded-xl object-cover"/>
              <div className="flex-1">
                <div className="font-semibold">{item.name}</div>
                <div className="text-sm text-slate-600">{currency(item.price)} • qty {item.qty}</div>
              </div>
              <Button variant="ghost" size="icon" onClick={()=>setCart(c=>c.filter(x=>x.id!==item.id))}><X className="h-4 w-4"/></Button>
            </div>
          ))}
        </div>
        <div className="mt-6 p-4 bg-slate-50 rounded-2xl">
          <div className="flex items-center justify-between font-semibold">
            <span>Total amount</span>
            <span>{currency(total)}</span>
          </div>
          <Dialog>
            <DialogTrigger asChild>
              <Button className="mt-4 w-full bg-slate-900 hover:bg-slate-800"><CreditCard className="h-4 w-4 mr-2"/> Checkout</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[720px] max-h-[85vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Checkout</DialogTitle>
              </DialogHeader>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <Card className="border-0 ring-1 ring-slate-100">
                    <CardHeader>
                      <CardTitle className="text-base">Address</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex items-center gap-2">
                        <RadioGroupItem id="home" value="home" defaultChecked />
                        <Label htmlFor="home">Home • 11 New Market, New York, USA</Label>
                      </div>
                      <div className="flex items-center gap-2">
                        <RadioGroupItem id="office" value="office" />
                        <Label htmlFor="office">Office • 2nd Street, Downtown, USA</Label>
                      </div>
                      <Textarea placeholder="Delivery notes" />
                    </CardContent>
                  </Card>
                  <Card className="border-0 ring-1 ring-slate-100">
                    <CardHeader>
                      <CardTitle className="text-base">Payment</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex items-center gap-2">
                        <RadioGroupItem id="mc" value="mc" defaultChecked />
                        <Label htmlFor="mc">Mastercard •••• 3311</Label>
                      </div>
                      <div className="flex items-center gap-2">
                        <RadioGroupItem id="visa" value="visa" />
                        <Label htmlFor="visa">Visa •••• 9920</Label>
                      </div>
                      <div className="flex items-center gap-2">
                        <RadioGroupItem id="cod" value="cod" />
                        <Label htmlFor="cod">Cash on Delivery</Label>
                      </div>
                    </CardContent>
                  </Card>
                </div>
                <div className="space-y-4">
                  <Card className="border-0 ring-1 ring-slate-100">
                    <CardHeader>
                      <CardTitle className="text-base">Order Summary</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2 text-sm">
                      {cart.map(i => (
                        <div key={i.id} className="flex justify-between"><span>{i.name} × {i.qty}</span><span>{currency(i.price * i.qty)}</span></div>
                      ))}
                      <hr className="my-2"/>
                      <div className="flex justify-between"><span>Delivery</span><span>{currency(3.5)}</span></div>
                      <div className="flex justify-between font-semibold text-slate-900"><span>Total</span><span>{currency(total + 3.5)}</span></div>
                      <Button className="mt-3 w-full bg-slate-900 hover:bg-slate-800"><Truck className="h-4 w-4 mr-2"/> Place Order</Button>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </SheetContent>
    </Sheet>
  );
}

function Hero({ onExplore }) {
  return (
    <section className="bg-gradient-to-b from-slate-900 to-slate-800 text-white">
      <div className="mx-auto max-w-6xl px-4 py-16 grid md:grid-cols-2 gap-8 items-center">
        <div>
          <div className="inline-flex items-center gap-2 bg-yellow-400/10 text-yellow-300 px-3 py-1 rounded-full text-xs">
            <Star className="h-3 w-3"/> Fresh delivery in 20–25 min
          </div>
          <h1 className="mt-4 text-4xl md:text-5xl font-extrabold tracking-tight">Welcome to Grocery Shop</h1>
          <p className="mt-3 text-white/80 max-w-prose">Embark on a culinary journey with fresh ingredients brought right to your kitchen.</p>
          <div className="mt-6 flex gap-3">
            <Button size="lg" className="bg-white text-slate-900 hover:bg-slate-100" onClick={onExplore}>Continue</Button>
            <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10">Learn more</Button>
          </div>
        </div>
        <div className="relative">
          <img src="https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1200&auto=format&fit=crop" alt="Strawberries" className="rounded-3xl shadow-2xl"/>
          <div className="absolute -bottom-6 -left-6 bg-white text-slate-900 px-4 py-3 rounded-2xl shadow-xl">
            <div className="font-semibold">Fresh Orange</div>
            <div className="text-sm text-slate-600">Popular fruit</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SearchBar({ query, setQuery }) {
  return (
    <div className="relative">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400"/>
      <Input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search fresh lemon…" className="pl-9 h-11 rounded-xl"/>
    </div>
  );
}

function OrderTimeline() {
  const steps = [
    { time: "9:30 AM", label: "Order Placed" },
    { time: "9:35 AM", label: "Pending" },
    { time: "9:50 AM", label: "Confirmed" },
    { time: "10:20 AM", label: "Processing" },
    { time: "10:45 AM", label: "Delivered" },
  ];
  return (
    <Card className="border-0 ring-1 ring-slate-100">
      <CardHeader>
        <CardTitle className="text-base">Order details</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {steps.map((s, i) => (
          <div key={i} className="flex items-start gap-4">
            <div className={`h-3 w-3 rounded-full ${i < 4 ? 'bg-emerald-500' : 'bg-slate-300'}`} />
            <div>
              <div className="font-medium">{s.label}</div>
              <div className="text-xs text-slate-500">{s.time}</div>
            </div>
          </div>
        ))}
        <div className="pt-2">
          <Button variant="outline" className="w-full">Leave a feedback</Button>
        </div>
      </CardContent>
    </Card>
  );
}

function MapCard() {
  return (
    <Card className="border-0 ring-1 ring-slate-100">
      <CardHeader>
        <CardTitle className="text-base">Location Map</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="aspect-[4/3] rounded-xl bg-[url('https://tile.openstreetmap.org/5/15/10.png')] bg-cover bg-center"/>
        <div className="flex items-center gap-3 text-sm text-slate-600">
          <MapPin className="h-4 w-4"/> 11 New Market, New York, USA
        </div>
        <div className="flex items-center gap-3 text-sm text-slate-600">
          <Clock className="h-4 w-4"/> 20–25 min (on the way)
        </div>
        <Button className="bg-slate-900 hover:bg-slate-800">Live Tracking</Button>
      </CardContent>
    </Card>
  );
}

export default function App() {
  const [current, setCurrent] = useState("home");
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState({ priceMax: 30, category: "fruits" });
  const [detailOpen, setDetailOpen] = useState(false);
  const [detailProduct, setDetailProduct] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState([]);

  const filtered = useMemo(() => {
    return PRODUCTS.filter(p => p.category === filters.category && p.price <= filters.priceMax && p.name.toLowerCase().includes(query.toLowerCase()));
  }, [filters, query]);

  const addToCart = (product, qty=1) => {
    setCart(c => {
      const exists = c.find(i => i.id === product.id);
      if (exists) return c.map(i => i.id===product.id ? { ...i, qty: i.qty + qty } : i);
      return [...c, { ...product, qty }];
    });
    setCartOpen(true);
  };

  const openDetail = (p) => { setDetailProduct(p); setDetailOpen(true); };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <TopBar onOpenAuth={()=>{}} onOpenCart={()=>setCartOpen(true)} />
      <main>
        {current === "home" && (
          <>
            <Hero onExplore={() => setCurrent("catalog")} />
            <section className="mx-auto max-w-6xl px-4 py-10 grid md:grid-cols-[280px_1fr] gap-8">
              <div className="space-y-4">
                <Card className="border-0 ring-1 ring-slate-100">
                  <CardHeader>
                    <CardTitle className="text-base">Filter</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <FilterSheet filters={filters} setFilters={setFilters} />
                    <div className="space-y-2">
                      <Label>Price</Label>
                      <Slider defaultValue={[filters.priceMax]} max={50} step={1} onValueChange={(v)=>setFilters(f=>({...f, priceMax: v[0]}))} />
                      <div className="text-sm text-slate-600">Up to {currency(filters.priceMax)}</div>
                    </div>
                    <div className="space-y-2">
                      <Label>Category</Label>
                      <RadioGroup value={filters.category} onValueChange={(v)=>setFilters(f=>({...f, category: v}))}>
                        {CATEGORIES.map(c => (
                          <div key={c.id} className="flex items-center gap-2 py-1">
                            <RadioGroupItem id={`l-${c.id}`} value={c.id} />
                            <Label htmlFor={`l-${c.id}`}>{c.name}</Label>
                          </div>
                        ))}
                      </RadioGroup>
                    </div>
                  </CardContent>
                </Card>
                <OrderTimeline />
              </div>
              <div>
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div>
                    <h2 className="text-2xl font-bold">Daily Grocery Food</h2>
                    <p className="text-slate-600 text-sm">Popular fruits • Best prices today</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <SearchBar query={query} setQuery={setQuery} />
                  </div>
                </div>
                <Tabs defaultValue="popular" className="mt-6">
                  <TabsList className="grid grid-cols-4 w-full md:w-auto">
                    <TabsTrigger value="popular">Popular</TabsTrigger>
                    <TabsTrigger value="new">New</TabsTrigger>
                    <TabsTrigger value="discount">Deals</TabsTrigger>
                    <TabsTrigger value="vegan">Vegan</TabsTrigger>
                  </TabsList>
                  <TabsContent value="popular" className="mt-6">
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                      {filtered.map(p => (
                        <ProductCard key={p.id} p={p} onOpen={openDetail} />
                      ))}
                    </div>
                    {filtered.length === 0 && (
                      <div className="text-center py-20 text-slate-500">No products match your filters.</div>
                    )}
                  </TabsContent>
                  <TabsContent value="new" className="mt-6 text-slate-600">New arrivals coming soon.</TabsContent>
                  <TabsContent value="discount" className="mt-6 text-slate-600">Discounts apply at checkout.</TabsContent>
                  <TabsContent value="vegan" className="mt-6 text-slate-600">All our fruits are vegan 🙂</TabsContent>
                </Tabs>
              </div>
            </section>
          </>
        )}

        {current === "catalog" && (
          <section className="mx-auto max-w-6xl px-4 py-10">
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="icon" onClick={()=>setCurrent("home")}><ChevronLeft/></Button>
              <h2 className="text-2xl font-bold">Fruits</h2>
            </div>
            <div className="mt-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {PRODUCTS.filter(p=>p.category==='fruits').map(p => (
                <ProductCard key={p.id} p={p} onOpen={openDetail} />
              ))}
            </div>
          </section>
        )}

        {current === "orders" && (
          <section className="mx-auto max-w-6xl px-4 py-10 grid md:grid-cols-2 gap-6">
            <OrderTimeline/>
            <MapCard/>
          </section>
        )}

        {current === "account" && (
          <section className="mx-auto max-w-3xl px-4 py-10">
            <Card className="border-0 ring-1 ring-slate-100">
              <CardHeader>
                <CardTitle className="text-base">Account</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-full bg-slate-200"/>
                  <div>
                    <div className="font-semibold">Ronald Richards</div>
                    <div className="text-sm text-slate-600">ronald@example.com</div>
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-3">
                  <Button variant="outline" className="gap-2"><LogIn className="h-4 w-4"/> Sign in</Button>
                  <Button className="gap-2 bg-slate-900 hover:bg-slate-800"><UserPlus className="h-4 w-4"/> Register</Button>
                </div>
              </CardContent>
            </Card>
          </section>
        )}
      </main>

      <BottomNav current={current} setCurrent={setCurrent} />

      <DetailDrawer open={detailOpen} onClose={()=>setDetailOpen(false)} product={detailProduct} addToCart={addToCart} />
      <CartDrawer cart={cart} setCart={setCart} open={cartOpen} setOpen={setCartOpen} />

      <footer className="mt-16 border-t border-slate-100">
        <div className="mx-auto max-w-6xl px-4 py-10 flex flex-col md:flex-row items-center justify-between">
          <Brand />
          <div className="text-sm text-slate-500 mt-3 md:mt-0">© 2025 Gronur Groceries. All rights reserved.</div>
        </div>
      </footer>
    </div>
  );
}
