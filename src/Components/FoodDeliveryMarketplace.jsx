import React, { useMemo, useState } from "react";
import {
  Search,
  MapPin,
  Star,
  Clock,
  ShoppingBag,
  CreditCard,
  Truck,
  Store,
  User,
  BarChart3,
  ShieldCheck,
  Bell,
  MessageCircle,
  Percent,
  Heart,
  Repeat,
  Menu,
  X,
  CheckCircle2,
  ArrowRight,
  PlayCircle,
  Bike,
  ChefHat,
  Smartphone,
  Utensils,
  HelpCircle,
} from "lucide-react";

function Button({ children, className = "", variant = "primary", ...props }) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold transition duration-200 disabled:pointer-events-none disabled:opacity-50";

  const variants = {
    primary: "bg-orange-500 text-white shadow-lg shadow-orange-200 hover:bg-orange-600",
    dark: "bg-zinc-950 text-white hover:bg-zinc-800",
    outline: "border border-orange-200 bg-white text-zinc-950 hover:bg-orange-50",
    ghost: "bg-transparent text-zinc-700 hover:bg-orange-50 hover:text-orange-600",
    light: "bg-white text-orange-600 hover:bg-orange-50",
  };

  return (
    <button className={`${base} ${variants[variant] || variants.primary} ${className}`} {...props}>
      {children}
    </button>
  );
}

function SectionLabel({ children }) {
  return (
    <p className="mb-3 text-sm font-extrabold uppercase tracking-[0.28em] text-orange-500">
      {children}
    </p>
  );
}

function Card({ children, className = "" }) {
  return <div className={`rounded-[2rem] bg-white shadow-sm ${className}`}>{children}</div>;
}

const restaurants = [
  {
    id: 1,
    name: "Queen Sushi House",
    cuisine: "Japanese Restaurant",
    rating: 4.8,
    reviews: "2,741 reviews",
    time: "25–35 min",
    fee: "$2.99",
    offer: "Editor's Choice",
    image:
      "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 2,
    name: "Brooklyn Burger Co.",
    cuisine: "Burgers & Fries",
    rating: 4.7,
    reviews: "1,928 reviews",
    time: "20–30 min",
    fee: "$1.99",
    offer: "Popular",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 3,
    name: "Sunset Tacos",
    cuisine: "Mexican Kitchen",
    rating: 4.9,
    reviews: "3,109 reviews",
    time: "20–35 min",
    fee: "Free delivery",
    offer: "Top Rated",
    image:
      "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 4,
    name: "Green Bowl Kitchen",
    cuisine: "Healthy Meals",
    rating: 4.8,
    reviews: "1,604 reviews",
    time: "30–40 min",
    fee: "$3.49",
    offer: "Healthy Pick",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 5,
    name: "Golden Line BBQ",
    cuisine: "BBQ & Grill",
    rating: 4.6,
    reviews: "1,219 reviews",
    time: "35–45 min",
    fee: "$2.49",
    offer: "20% Off",
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 6,
    name: "Oemah Coffee Bar",
    cuisine: "Coffee & Breakfast",
    rating: 4.7,
    reviews: "982 reviews",
    time: "15–25 min",
    fee: "$1.49",
    offer: "Fast Delivery",
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=1200&auto=format&fit=crop",
  },
];

const menuItems = [
  {
    name: "Loaded Smash Burger",
    category: "Burger",
    price: "$12.99",
    image:
      "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=900&auto=format&fit=crop",
  },
  {
    name: "Street Taco Box",
    category: "Mexican",
    price: "$10.49",
    image:
      "https://images.unsplash.com/photo-1552332386-f8dd00dc2f85?q=80&w=900&auto=format&fit=crop",
  },
  {
    name: "Sushi Lunch Set",
    category: "Japanese",
    price: "$16.99",
    image:
      "https://images.unsplash.com/photo-1553621042-f6e147245754?q=80&w=900&auto=format&fit=crop",
  },
  {
    name: "Fresh Power Bowl",
    category: "Healthy",
    price: "$11.49",
    image:
      "https://images.unsplash.com/photo-1540420773420-3366772f4999?q=80&w=900&auto=format&fit=crop",
  },
];

const categories = ["Pizza", "Burger", "Tacos", "Chicken", "Sushi", "BBQ", "Coffee", "Healthy"];

function FeatureCard({ icon: Icon, title, text }) {
  return (
    <Card className="border border-orange-100 p-7 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-orange-100">
      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-100 text-orange-600">
        <Icon size={26} />
      </div>
      <h3 className="text-xl font-black text-zinc-950">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-zinc-600">{text}</p>
    </Card>
  );
}

function RestaurantCard({ restaurant }) {
  return (
    <Card className="overflow-hidden border border-zinc-100 transition hover:-translate-y-1 hover:shadow-2xl hover:shadow-orange-100">
      <div className="relative h-56 overflow-hidden">
        <img src={restaurant.image} alt={restaurant.name} className="h-full w-full object-cover" />
        <div className="absolute left-4 top-4 rounded-full bg-orange-500 px-4 py-2 text-xs font-black text-white">
          {restaurant.offer}
        </div>
        <button className="absolute right-4 top-4 rounded-full bg-white p-3 text-orange-500 shadow-md">
          <Heart size={18} />
        </button>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-black text-zinc-950">{restaurant.name}</h3>
        <p className="mt-1 text-sm font-semibold text-zinc-500">{restaurant.cuisine}</p>
        <div className="mt-4 flex items-center justify-between gap-3 text-sm text-zinc-600">
          <span className="flex items-center gap-1 font-bold text-zinc-950">
            <Star className="fill-orange-400 text-orange-400" size={16} /> {restaurant.rating}
          </span>
          <span>{restaurant.reviews}</span>
        </div>
        <div className="mt-4 flex flex-wrap gap-2 text-xs font-bold text-zinc-600">
          <span className="rounded-full bg-orange-50 px-3 py-2">{restaurant.time}</span>
          <span className="rounded-full bg-orange-50 px-3 py-2">{restaurant.fee}</span>
        </div>
      </div>
    </Card>
  );
}

function DashboardCard({ icon: Icon, title, items }) {
  return (
    <Card className="border border-zinc-100 p-6">
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-zinc-950 text-white">
          <Icon size={20} />
        </div>
        <h3 className="text-lg font-black text-zinc-950">{title}</h3>
      </div>
      <ul className="space-y-3 text-sm text-zinc-600">
        {items.map((item) => (
          <li key={item} className="flex gap-2">
            <CheckCircle2 className="mt-0.5 shrink-0 text-orange-500" size={16} />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}

export default function FoodDeliveryMarketplace() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [cartCount, setCartCount] = useState(2);

  const filteredRestaurants = useMemo(() => {
    const term = query.toLowerCase().trim();
    if (!term) return restaurants;

    return restaurants.filter(
      (restaurant) =>
        restaurant.name.toLowerCase().includes(term) ||
        restaurant.cuisine.toLowerCase().includes(term)
    );
  }, [query]);

  const navLinks = ["Home", "Restaurants", "Menu", "How It Works", "Partner", "FAQ"];

  return (
    <div className="min-h-screen bg-[#fff7ec] text-zinc-950">
      <header className="sticky top-0 z-50 border-b border-orange-100 bg-[#fff7ec]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-5 sm:px-6 lg:px-8">
          <a href="#home" className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-500 text-white shadow-lg shadow-orange-200">
              <ShoppingBag size={25} />
            </div>
            <div>
              <p className="text-xl font-black leading-none tracking-tight">BiteRoute</p>
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-orange-500">USA</p>
            </div>
          </a>

          <nav className="hidden items-center gap-8 text-sm font-bold text-zinc-700 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase().replaceAll(" ", "-")}`}
                className="hover:text-orange-500"
              >
                {link}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <Button variant="ghost">Login</Button>
            <Button>Get Started</Button>
          </div>

          <button
            className="rounded-xl bg-white p-3 shadow-sm lg:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X /> : <Menu />}
          </button>
        </div>

        {mobileOpen && (
          <div className="border-t border-orange-100 bg-white px-4 py-5 lg:hidden">
            <div className="flex flex-col gap-4 text-sm font-bold">
              {navLinks.map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase().replaceAll(" ", "-")}`}
                  onClick={() => setMobileOpen(false)}
                >
                  {link}
                </a>
              ))}
              <Button>Get Started</Button>
            </div>
          </div>
        )}
      </header>

      <main id="home">
        <section className="relative overflow-hidden px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="absolute -right-24 top-24 h-72 w-72 rounded-full bg-orange-300/30 blur-3xl" />
          <div className="absolute -left-24 bottom-10 h-72 w-72 rounded-full bg-yellow-300/30 blur-3xl" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1fr_0.9fr]">
            <div>
              <h1 className="text-6xl font-black tracking-tight text-zinc-950 sm:text-7xl lg:text-8xl">
                Hungry?
              </h1>
              <h2 className="mt-5 max-w-2xl text-3xl font-black leading-tight text-zinc-950 sm:text-5xl">
                Let&apos;s find something delicious for you.
              </h2>
              <p className="mt-6 max-w-xl text-lg leading-8 text-zinc-600">
                Order from top-rated restaurants across US cities. Search by ZIP code, browse menus,
                pay securely, and track your delivery in real time.
              </p>

              <div className="mt-8 rounded-[2rem] bg-white p-3 shadow-2xl shadow-orange-100">
                <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
                  <label className="flex items-center gap-3 rounded-full bg-[#fff7ec] px-5 py-4">
                    <MapPin className="text-orange-500" size={22} />
                    <input
                      value={query}
                      onChange={(event) => setQuery(event.target.value)}
                      placeholder="Enter your location or cuisine"
                      className="w-full bg-transparent text-sm font-semibold outline-none placeholder:text-zinc-400"
                    />
                  </label>
                  <Button className="px-8 py-4">
                    <Search size={18} /> Search
                  </Button>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setQuery(category)}
                    className="rounded-full bg-white px-4 py-2 text-sm font-bold text-zinc-700 shadow-sm transition hover:bg-orange-500 hover:text-white"
                  >
                    {category}
                  </button>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Button variant="dark">
                  Order Now <ArrowRight size={17} />
                </Button>
                <Button variant="outline">
                  <PlayCircle size={18} /> Watch Demo
                </Button>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -left-6 top-10 z-10 rounded-[2rem] bg-white p-5 shadow-2xl shadow-orange-100">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-green-100 text-green-600">
                    <CheckCircle2 />
                  </div>
                  <div>
                    <p className="text-sm font-black">Order Confirmed</p>
                    <p className="text-xs text-zinc-500">Arrives in 28 min</p>
                  </div>
                </div>
              </div>

              <div className="relative overflow-hidden rounded-[3rem] bg-orange-500 p-4 shadow-2xl shadow-orange-200">
                <img
                  src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1400&auto=format&fit=crop"
                  alt="Food delivery meal spread"
                  className="h-[520px] w-full rounded-[2.3rem] object-cover"
                />
                <div className="absolute bottom-8 left-8 right-8 rounded-[2rem] bg-white/95 p-5 shadow-xl backdrop-blur">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-bold text-zinc-500">Live tracking</p>
                      <h3 className="text-xl font-black">Courier is near you</h3>
                    </div>
                    <Truck className="text-orange-500" size={30} />
                  </div>
                  <div className="mt-5 grid grid-cols-4 gap-2">
                    {["Confirm", "Cook", "Pickup", "Deliver"].map((step, index) => (
                      <div key={step}>
                        <div
                          className={`h-2 rounded-full ${
                            index < 3 ? "bg-orange-500" : "bg-orange-100"
                          }`}
                        />
                        <p className="mt-2 text-[11px] font-bold text-zinc-500">{step}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white py-20">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
            <div className="relative">
              <div className="rounded-[3rem] bg-[#fff7ec] p-5">
                <img
                  src="https://images.unsplash.com/photo-1526367790999-0150786686a2?q=80&w=1200&auto=format&fit=crop"
                  alt="Mobile food ordering app"
                  className="h-[460px] w-full rounded-[2.5rem] object-cover"
                />
              </div>
            </div>
            <div>
              <SectionLabel>Available on mobile</SectionLabel>
              <h2 className="text-4xl font-black tracking-tight sm:text-5xl">
                Eat whatever, eat whenever.
              </h2>
              <p className="mt-5 text-lg leading-8 text-zinc-600">
                Give customers a fast ordering experience with saved addresses, favorites, previous
                orders, secure checkout, and delivery notifications.
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <FeatureCard
                  icon={Smartphone}
                  title="Mobile Friendly"
                  text="Responsive design for phone, tablet, and desktop users."
                />
                <FeatureCard
                  icon={CreditCard}
                  title="Easy Payment"
                  text="Support cards, Apple Pay, Google Pay, Stripe, and PayPal."
                />
              </div>
            </div>
          </div>
        </section>

        <section className="px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-3xl text-center">
              <SectionLabel>Why BiteRoute?</SectionLabel>
              <h2 className="text-4xl font-black tracking-tight sm:text-5xl">
                We care for your precious time.
              </h2>
              <p className="mt-5 text-lg leading-8 text-zinc-600">
                A delivery marketplace for customers, restaurants, drivers, and admins in one platform.
              </p>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              <FeatureCard
                icon={Utensils}
                title="The Best Restaurants"
                text="Show nearby restaurants by cuisine, ratings, delivery time, offers, and distance."
              />
              <FeatureCard
                icon={Bike}
                title="Fast Couriers"
                text="Drivers can accept deliveries, use map navigation, and update live order status."
              />
              <FeatureCard
                icon={MessageCircle}
                title="24/7 Support"
                text="Handle refunds, disputes, tickets, cancellations, and customer questions."
              />
            </div>
          </div>
        </section>

        <section id="menu" className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <div>
                <SectionLabel>Popular menu</SectionLabel>
                <h2 className="text-4xl font-black tracking-tight sm:text-5xl">Trending meals today</h2>
              </div>
              <Button variant="outline">More Menu</Button>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {menuItems.map((item) => (
                <Card key={item.name} className="overflow-hidden border border-zinc-100">
                  <img src={item.image} alt={item.name} className="h-48 w-full object-cover" />
                  <div className="p-5">
                    <p className="text-xs font-black uppercase tracking-[0.2em] text-orange-500">
                      {item.category}
                    </p>
                    <h3 className="mt-2 text-lg font-black">{item.name}</h3>
                    <div className="mt-4 flex items-center justify-between">
                      <span className="text-xl font-black text-orange-500">{item.price}</span>
                      <Button
                        onClick={() => setCartCount(cartCount + 1)}
                        className="px-4 py-2 text-xs"
                      >
                        Add
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="restaurants" className="px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <div>
                <SectionLabel>Popular restaurants</SectionLabel>
                <h2 className="text-4xl font-black tracking-tight sm:text-5xl">
                  Top places near you
                </h2>
                <p className="mt-4 max-w-2xl text-zinc-600">
                  Browse restaurants by ZIP code, cuisine, ratings, delivery fee, and delivery time.
                </p>
              </div>
              <Button variant="outline">More Restaurants</Button>
            </div>

            <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
              {filteredRestaurants.map((restaurant) => (
                <RestaurantCard key={restaurant.id} restaurant={restaurant} />
              ))}
            </div>
          </div>
        </section>

        <section id="how-it-works" className="bg-white py-20">
          <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.85fr_1fr] lg:px-8">
            <div>
              <SectionLabel>How it works</SectionLabel>
              <h2 className="text-4xl font-black tracking-tight sm:text-5xl">
                Easy steps from your phone.
              </h2>
              <p className="mt-5 text-lg leading-8 text-zinc-600">
                Customers can search, order, pay, and track delivery in a simple flow built for the
                USA market.
              </p>
              <img
                src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=1200&auto=format&fit=crop"
                alt="Ordering food from phone"
                className="mt-8 h-80 w-full rounded-[2.5rem] object-cover"
              />
            </div>

            <div className="space-y-5">
              {[
                ["01", "Find Restaurants", "Search by ZIP code, city, address, or cuisine."],
                ["02", "Order Menu", "Choose food items, customize add-ons, and apply promo codes."],
                ["03", "Find Courier", "Assign nearby drivers and show pickup route details."],
                ["04", "Deliver Your Order", "Track order status until the meal reaches the customer."],
              ].map(([number, title, text]) => (
                <Card key={number} className="flex gap-5 border border-orange-100 p-6">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-orange-500 text-xl font-black text-white">
                    {number}
                  </div>
                  <div>
                    <h3 className="text-xl font-black">{title}</h3>
                    <p className="mt-2 leading-7 text-zinc-600">{text}</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="dashboards" className="px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-3xl text-center">
              <SectionLabel>Dashboard system</SectionLabel>
              <h2 className="text-4xl font-black tracking-tight sm:text-5xl">
                One platform for every role
              </h2>
            </div>
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              <DashboardCard
                icon={User}
                title="Customer"
                items={["Saved addresses", "Favorite restaurants", "Past orders", "Reviews"]}
              />
              <DashboardCard
                icon={Store}
                title="Restaurant"
                items={["Manage menu", "Accept orders", "View earnings", "Read reviews"]}
              />
              <DashboardCard
                icon={Truck}
                title="Driver"
                items={["Assigned orders", "Map navigation", "Update status", "View earnings"]}
              />
              <DashboardCard
                icon={BarChart3}
                title="Admin"
                items={["Users", "Payments", "Refunds", "Analytics"]}
              />
            </div>
          </div>
        </section>

        <section id="partner" className="bg-zinc-950 py-20 text-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <SectionLabel>Want to join partnership?</SectionLabel>
              <h2 className="text-4xl font-black tracking-tight sm:text-5xl">
                Grow with BiteRoute USA
              </h2>
              <p className="mt-5 text-lg leading-8 text-zinc-300">
                Restaurants and couriers can join the marketplace and manage their own work from a
                dedicated dashboard.
              </p>
            </div>

            <div className="mt-10 grid gap-7 md:grid-cols-2">
              <div className="rounded-[2.5rem] bg-white p-6 text-zinc-950">
                <img
                  src="https://images.unsplash.com/photo-1526367790999-0150786686a2?q=80&w=1200&auto=format&fit=crop"
                  alt="Courier partner"
                  className="h-72 w-full rounded-[2rem] object-cover"
                />
                <div className="mt-6 flex items-start gap-4">
                  <div className="rounded-2xl bg-orange-100 p-4 text-orange-500">
                    <Bike />
                  </div>
                  <div>
                    <h3 className="text-2xl font-black">Become a Courier</h3>
                    <p className="mt-2 leading-7 text-zinc-600">
                      Accept delivery requests, navigate pickups, update delivery status, and track earnings.
                    </p>
                    <Button className="mt-5">Earn Money</Button>
                  </div>
                </div>
              </div>

              <div className="rounded-[2.5rem] bg-white p-6 text-zinc-950">
                <img
                  src="https://images.unsplash.com/photo-1556911220-bff31c812dba?q=80&w=1200&auto=format&fit=crop"
                  alt="Restaurant merchant"
                  className="h-72 w-full rounded-[2rem] object-cover"
                />
                <div className="mt-6 flex items-start gap-4">
                  <div className="rounded-2xl bg-orange-100 p-4 text-orange-500">
                    <ChefHat />
                  </div>
                  <div>
                    <h3 className="text-2xl font-black">Become a Merchant</h3>
                    <p className="mt-2 leading-7 text-zinc-600">
                      Add menus, control availability, accept orders, manage offers, and view sales reports.
                    </p>
                    <Button className="mt-5">Learn More</Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="faq" className="bg-white py-20">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1fr] lg:px-8">
            <div>
              <SectionLabel>FAQ</SectionLabel>
              <h2 className="text-4xl font-black tracking-tight sm:text-5xl">
                Frequently asked questions
              </h2>
              <p className="mt-5 text-lg leading-8 text-zinc-600">
                Add clear answers about delivery times, payments, cancellations, refunds, and support.
              </p>
            </div>

            <div className="space-y-4">
              {[
                ["How long does delivery take?", "Delivery time depends on restaurant prep time, courier distance, and city traffic."],
                ["Can I cancel an order?", "Customers can cancel before the restaurant starts preparing the order."],
                ["What payment methods are available?", "The platform can support cards, Stripe, PayPal, Apple Pay, and Google Pay."],
                ["Can restaurants manage their own menu?", "Yes, restaurant partners get a dashboard for menus, prices, offers, and orders."],
              ].map(([question, answer]) => (
                <Card key={question} className="border border-zinc-100 p-6">
                  <div className="flex gap-3">
                    <HelpCircle className="mt-1 shrink-0 text-orange-500" />
                    <div>
                      <h3 className="font-black">{question}</h3>
                      <p className="mt-2 leading-7 text-zinc-600">{answer}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl rounded-[3rem] bg-orange-500 p-8 text-white shadow-2xl shadow-orange-200 sm:p-12 lg:p-16">
            <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <h2 className="text-4xl font-black tracking-tight sm:text-5xl">
                  Ready to launch your food marketplace?
                </h2>
                <p className="mt-4 max-w-2xl text-lg leading-8 text-orange-50">
                  Start with search, menus, checkout, order tracking, restaurant dashboard, driver dashboard,
                  and admin analytics.
                </p>
              </div>
              <Button variant="light" className="px-8 py-4">
                Start Building <ArrowRight size={18} />
              </Button>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-zinc-950 px-4 py-14 text-white sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[1.2fr_0.8fr_0.8fr_0.8fr]">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-500 text-white">
                <ShoppingBag />
              </div>
              <div>
                <p className="text-xl font-black leading-none">BiteRoute</p>
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-orange-400">USA</p>
              </div>
            </div>
            <p className="mt-5 max-w-sm leading-7 text-zinc-400">
              A modern food delivery marketplace concept for US restaurants, couriers, customers,
              and platform admins.
            </p>
          </div>

          <div>
            <h3 className="font-black">Company</h3>
            <div className="mt-4 space-y-3 text-sm text-zinc-400">
              <p>About Us</p>
              <p>Team</p>
              <p>Career</p>
              <p>Partner</p>
            </div>
          </div>

          <div>
            <h3 className="font-black">Support</h3>
            <div className="mt-4 space-y-3 text-sm text-zinc-400">
              <p>Help Center</p>
              <p>FAQ</p>
              <p>My Account</p>
              <p>Community</p>
            </div>
          </div>

          <div>
            <h3 className="font-black">Platform</h3>
            <div className="mt-4 space-y-3 text-sm text-zinc-400">
              <p>Customer App</p>
              <p>Restaurant Portal</p>
              <p>Driver Portal</p>
              <p>Admin Dashboard</p>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-10 flex max-w-7xl flex-col justify-between gap-4 border-t border-white/10 pt-6 text-sm text-zinc-500 sm:flex-row">
          <p>© 2026 BiteRoute USA. Original design concept.</p>
          <p>Privacy Policy · Terms · Cookie Policy</p>
        </div>
      </footer>
    </div>
  );
}
