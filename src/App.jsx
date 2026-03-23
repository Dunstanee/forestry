import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import {
  FiArrowRight,
  FiCheckCircle,
  FiDroplet,
  FiGlobe,
  FiHeart,
  FiShoppingCart,
  FiSun,
  FiTruck,
  FiUsers,
  FiWind,
} from 'react-icons/fi'

const impactStats = [
  { label: 'Trees Planted', value: '1.2M+' },
  { label: 'Partner Communities', value: '230+' },
  { label: 'Hectares Restored', value: '18,500' },
  { label: 'Annual CO2 Captured', value: '66,000 t' },
]

const benefitCards = [
  {
    icon: FiWind,
    title: 'Cleaner Air',
    text: 'Healthy forests absorb pollutants and capture carbon, improving regional air quality.',
  },
  {
    icon: FiDroplet,
    title: 'Water Security',
    text: 'Forest cover protects watersheds and supports rainfall cycles essential for agriculture.',
  },
  {
    icon: FiSun,
    title: 'Climate Resilience',
    text: 'Native vegetation reduces heat stress, stabilizes soils, and strengthens ecosystems.',
  },
  {
    icon: FiUsers,
    title: 'Local Livelihoods',
    text: 'Sustainable forestry creates green jobs and supports families through restoration work.',
  },
]

const marketplaceTrees = [
  {
    id: 1,
    name: 'African Mahogany',
    category: 'Hardwood',
    price: 24,
    stock: 120,
    image:
      'https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 2,
    name: 'Bamboo Bundle',
    category: 'Fast-Growth',
    price: 18,
    stock: 200,
    image:
      'https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 3,
    name: 'Mango Tree Seedling',
    category: 'Fruit Tree',
    price: 16,
    stock: 165,
    image:
      'https://images.unsplash.com/photo-1463123081488-789f998ac9c4?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 4,
    name: 'Pine Restoration Pack',
    category: 'Reforestation',
    price: 22,
    stock: 94,
    image:
      'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=900&q=80',
  },
]

function App() {
  const [supportData, setSupportData] = useState({
    fullName: '',
    email: '',
    amount: '',
    supportType: 'monthly',
    note: '',
  })
  const [supportSubmitted, setSupportSubmitted] = useState(false)
  const [cart, setCart] = useState([])
  const [orderData, setOrderData] = useState({
    customer: '',
    phone: '',
    address: '',
    deliveryDate: '',
  })
  const [orderPlaced, setOrderPlaced] = useState(false)

  const cartTotal = useMemo(
    () =>
      cart.reduce((total, item) => {
        return total + item.price * item.quantity
      }, 0),
    [cart],
  )

  const handleSupportChange = (event) => {
    const { name, value } = event.target
    setSupportData((prev) => ({ ...prev, [name]: value }))
  }

  const submitSupportForm = (event) => {
    event.preventDefault()
    setSupportSubmitted(true)
    setSupportData({
      fullName: '',
      email: '',
      amount: '',
      supportType: 'monthly',
      note: '',
    })
  }

  const addToCart = (tree) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === tree.id)
      if (existing) {
        return prev.map((item) =>
          item.id === tree.id ? { ...item, quantity: item.quantity + 1 } : item,
        )
      }
      return [...prev, { ...tree, quantity: 1 }]
    })
  }

  const submitOrder = (event) => {
    event.preventDefault()
    if (!cart.length) return
    setOrderPlaced(true)
    setCart([])
    setOrderData({
      customer: '',
      phone: '',
      address: '',
      deliveryDate: '',
    })
  }

  return (
    <div className="text-slate-900">
      <header className="noise-overlay relative overflow-hidden bg-gradient-to-br from-forest-900 via-forest-700 to-forest-500 text-white">
        <div className="absolute -left-14 top-20 h-36 w-36 animate-floatSlow rounded-full bg-white/10 blur-2xl" />
        <div className="absolute -right-16 top-8 h-48 w-48 animate-floatSlow rounded-full bg-lime-300/20 blur-3xl" />
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <h1 className="text-2xl font-bold tracking-wide">ForestryGuard</h1>
          <div className="hidden gap-6 text-sm md:flex">
            <a href="#impact" className="hover:text-lime-200">
              Impact
            </a>
            <a href="#support" className="hover:text-lime-200">
              Support
            </a>
            <a href="#marketplace" className="hover:text-lime-200">
              Marketplace
            </a>
          </div>
        </nav>
        <section className="mx-auto grid max-w-6xl gap-10 px-6 pb-20 pt-4 md:grid-cols-2 md:items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-1 text-sm">
              <FiGlobe />
              Protecting Forests, Strengthening Futures
            </p>
            <h2 className="text-4xl font-bold leading-tight md:text-5xl">
              Conserving forests to secure biodiversity, climate balance, and
              thriving vegetation.
            </h2>
            <p className="mt-5 max-w-xl text-white/85">
              We work with communities and restoration specialists to rehabilitate
              degraded lands, expand native vegetation, and create measurable
              environmental and social outcomes.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#support"
                className="rounded-xl bg-lime-300 px-5 py-3 font-semibold text-forest-900 transition hover:bg-lime-200"
              >
                Support Conservation
              </a>
              <a
                href="#marketplace"
                className="rounded-xl border border-white/40 px-5 py-3 font-semibold transition hover:bg-white/10"
              >
                Order Trees
              </a>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <img
              src="https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=80"
              alt="Dense green forest canopy"
              className="h-[420px] w-full rounded-3xl object-cover shadow-soft"
            />
            <div className="absolute -bottom-6 left-5 rounded-2xl border border-white/30 bg-white/85 px-4 py-3 text-slate-900 backdrop-blur">
              <p className="text-sm font-semibold">Annual Restoration Goal</p>
              <p className="text-xl font-extrabold text-forest-700">2,000,000 trees</p>
            </div>
          </motion.div>
        </section>
      </header>

      <main>
        <section id="impact" className="mx-auto max-w-6xl px-6 py-16">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {impactStats.map((item) => (
              <div key={item.label} className="rounded-2xl bg-white p-6 shadow-soft">
                <p className="text-3xl font-bold text-forest-700">{item.value}</p>
                <p className="mt-1 text-slate-600">{item.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-2">
            <div>
              <h3 className="text-3xl font-bold text-slate-900">
                Why forestry conservation matters
              </h3>
              <p className="mt-4 text-slate-600">
                Forest ecosystems regulate climate, shelter wildlife, enrich soil
                fertility, and sustain food and water systems. Strategic
                vegetation support secures long-term ecological and economic value.
              </p>
              <div className="mt-6 space-y-4">
                {[
                  'Prevent deforestation and protect biodiversity hotspots.',
                  'Rebuild degraded landscapes with native species.',
                  'Improve livelihoods through sustainable green enterprise.',
                ].map((item) => (
                  <p key={item} className="flex items-start gap-2 text-slate-700">
                    <FiCheckCircle className="mt-1 text-forest-600" />
                    {item}
                  </p>
                ))}
              </div>
            </div>
            <img
              src="https://images.unsplash.com/photo-1534461332779-7c72a3ff4f62?auto=format&fit=crop&w=1200&q=80"
              alt="People planting a tree for restoration"
              className="h-full min-h-80 w-full rounded-3xl object-cover shadow-soft"
            />
          </div>
        </section>

        <section className="bg-white py-16">
          <div className="mx-auto max-w-6xl px-6">
            <h3 className="text-center text-3xl font-bold">Benefits of Vegetation Support</h3>
            <p className="mx-auto mt-3 max-w-2xl text-center text-slate-600">
              Every tree contributes to stronger ecosystems and healthier communities.
            </p>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {benefitCards.map((card) => (
                <motion.article
                  key={card.title}
                  whileHover={{ y: -6 }}
                  className="rounded-2xl border border-slate-100 bg-slate-50 p-5"
                >
                  <card.icon className="text-2xl text-forest-600" />
                  <h4 className="mt-3 text-lg font-semibold">{card.title}</h4>
                  <p className="mt-2 text-sm text-slate-600">{card.text}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section id="support" className="mx-auto grid max-w-6xl gap-8 px-6 py-16 md:grid-cols-2">
          <div className="rounded-3xl bg-forest-900 p-8 text-white">
            <h3 className="text-3xl font-bold">Financial Support Form</h3>
            <p className="mt-3 text-white/85">
              Help fund restoration, community training, seedling nurseries, and
              long-term ecosystem stewardship.
            </p>
            <div className="mt-7 space-y-4">
              <p className="flex items-center gap-2 text-sm">
                <FiHeart className="text-lime-300" />
                100% transparent fund allocation
              </p>
              <p className="flex items-center gap-2 text-sm">
                <FiTruck className="text-lime-300" />
                Direct support for regional restoration logistics
              </p>
              <p className="flex items-center gap-2 text-sm">
                <FiGlobe className="text-lime-300" />
                Verified environmental impact reporting
              </p>
            </div>
          </div>
          <form onSubmit={submitSupportForm} className="rounded-3xl bg-white p-8 shadow-soft">
            <div className="grid gap-4">
              <label className="text-sm font-semibold">Full Name</label>
              <input
                name="fullName"
                value={supportData.fullName}
                onChange={handleSupportChange}
                required
                className="rounded-xl border border-slate-200 px-4 py-3 outline-none ring-forest-300 transition focus:ring"
              />
              <label className="text-sm font-semibold">Email Address</label>
              <input
                name="email"
                type="email"
                value={supportData.email}
                onChange={handleSupportChange}
                required
                className="rounded-xl border border-slate-200 px-4 py-3 outline-none ring-forest-300 transition focus:ring"
              />
              <label className="text-sm font-semibold">Support Amount (USD)</label>
              <input
                name="amount"
                type="number"
                min="10"
                value={supportData.amount}
                onChange={handleSupportChange}
                required
                className="rounded-xl border border-slate-200 px-4 py-3 outline-none ring-forest-300 transition focus:ring"
              />
              <label className="text-sm font-semibold">Support Type</label>
              <select
                name="supportType"
                value={supportData.supportType}
                onChange={handleSupportChange}
                className="rounded-xl border border-slate-200 px-4 py-3 outline-none ring-forest-300 transition focus:ring"
              >
                <option value="monthly">Monthly Contribution</option>
                <option value="one-time">One-Time Donation</option>
                <option value="corporate">Corporate Partnership</option>
              </select>
              <label className="text-sm font-semibold">Message (Optional)</label>
              <textarea
                name="note"
                rows="3"
                value={supportData.note}
                onChange={handleSupportChange}
                className="rounded-xl border border-slate-200 px-4 py-3 outline-none ring-forest-300 transition focus:ring"
              />
              <button
                type="submit"
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-forest-700 px-5 py-3 font-semibold text-white transition hover:bg-forest-800"
              >
                Submit Financial Support
                <FiArrowRight />
              </button>
            </div>
            {supportSubmitted && (
              <p className="mt-4 rounded-xl bg-forest-50 p-3 text-sm text-forest-700">
                Thank you. Your support request has been received successfully.
              </p>
            )}
          </form>
        </section>

        <section id="marketplace" className="bg-slate-900 py-16 text-white">
          <div className="mx-auto max-w-6xl px-6">
            <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="text-3xl font-bold">Tree Marketplace</h3>
                <p className="mt-2 text-slate-300">
                  Purchase seedlings and restoration packs for farms, landscapes, and
                  community projects.
                </p>
              </div>
              <div className="rounded-xl bg-white/10 px-4 py-2 text-sm">
                Cart Total: <span className="font-bold">${cartTotal.toFixed(2)}</span>
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
              <div className="grid gap-5 sm:grid-cols-2 lg:col-span-2">
                {marketplaceTrees.map((tree) => (
                  <article
                    key={tree.id}
                    className="overflow-hidden rounded-2xl border border-white/10 bg-white/5"
                  >
                    <img
                      src={tree.image}
                      alt={tree.name}
                      className="h-44 w-full object-cover"
                    />
                    <div className="p-4">
                      <p className="text-xs uppercase text-lime-200">{tree.category}</p>
                      <h4 className="mt-1 text-lg font-semibold">{tree.name}</h4>
                      <p className="mt-1 text-sm text-slate-300">Stock: {tree.stock}</p>
                      <div className="mt-4 flex items-center justify-between">
                        <p className="text-xl font-bold">${tree.price}</p>
                        <button
                          onClick={() => addToCart(tree)}
                          className="inline-flex items-center gap-2 rounded-lg bg-lime-300 px-3 py-2 text-sm font-semibold text-forest-900 transition hover:bg-lime-200"
                        >
                          <FiShoppingCart />
                          Add
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              <form
                onSubmit={submitOrder}
                className="rounded-2xl border border-white/10 bg-white/5 p-5"
              >
                <h4 className="text-xl font-bold">Place Your Order</h4>
                <p className="mt-1 text-sm text-slate-300">
                  Complete this form to schedule delivery.
                </p>
                <div className="mt-4 space-y-3">
                  <input
                    placeholder="Full Name"
                    value={orderData.customer}
                    onChange={(event) =>
                      setOrderData((prev) => ({ ...prev, customer: event.target.value }))
                    }
                    required
                    className="w-full rounded-lg border border-white/15 bg-white/10 px-3 py-2 outline-none placeholder:text-slate-300 focus:ring-2 focus:ring-lime-300"
                  />
                  <input
                    placeholder="Phone Number"
                    value={orderData.phone}
                    onChange={(event) =>
                      setOrderData((prev) => ({ ...prev, phone: event.target.value }))
                    }
                    required
                    className="w-full rounded-lg border border-white/15 bg-white/10 px-3 py-2 outline-none placeholder:text-slate-300 focus:ring-2 focus:ring-lime-300"
                  />
                  <textarea
                    rows="3"
                    placeholder="Delivery Address"
                    value={orderData.address}
                    onChange={(event) =>
                      setOrderData((prev) => ({ ...prev, address: event.target.value }))
                    }
                    required
                    className="w-full rounded-lg border border-white/15 bg-white/10 px-3 py-2 outline-none placeholder:text-slate-300 focus:ring-2 focus:ring-lime-300"
                  />
                  <input
                    type="date"
                    value={orderData.deliveryDate}
                    onChange={(event) =>
                      setOrderData((prev) => ({ ...prev, deliveryDate: event.target.value }))
                    }
                    required
                    className="w-full rounded-lg border border-white/15 bg-white/10 px-3 py-2 outline-none focus:ring-2 focus:ring-lime-300"
                  />
                  <button
                    type="submit"
                    disabled={!cart.length}
                    className="w-full rounded-lg bg-lime-300 px-4 py-3 font-semibold text-forest-900 transition hover:bg-lime-200 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Confirm Order
                  </button>
                </div>
                {orderPlaced && (
                  <p className="mt-3 rounded-lg bg-forest-100 px-3 py-2 text-sm text-forest-800">
                    Order received. Our team will contact you shortly for confirmation.
                  </p>
                )}
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="w-full bg-forest-900 px-6 py-8 text-center text-sm font-medium text-white">
        © {new Date().getFullYear()} ForestryGuard. Conserving forests for the next
        generation.
      </footer>
    </div>
  )
}

export default App
