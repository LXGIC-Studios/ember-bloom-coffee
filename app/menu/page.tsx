import type { Metadata } from "next";
import MenuItem from "../components/MenuItem";

export const metadata: Metadata = {
  title: "Menu | Ember & Bloom Coffee",
  description:
    "Explore our craft coffee menu -- espresso drinks, brewed coffee, tea, pastries, and seasonal specials.",
};

const menu = {
  "Espresso Drinks": [
    {
      name: "Espresso",
      description: "Bold, rich, and perfectly pulled",
      price: "$3.50",
    },
    {
      name: "Americano",
      description: "Espresso lengthened with hot water, smooth and clean",
      price: "$4.00",
    },
    {
      name: "Cortado",
      description: "Equal parts espresso and velvety steamed milk",
      price: "$4.50",
    },
    {
      name: "Lavender Latte",
      description:
        "House-made lavender syrup, espresso, steamed oat milk",
      price: "$5.75",
    },
    {
      name: "Cappuccino",
      description: "Classic foam-forward espresso, dusted with cocoa",
      price: "$5.00",
    },
    {
      name: "Flat White",
      description: "Velvety microfoam over a double ristretto",
      price: "$5.25",
    },
    {
      name: "Mocha",
      description:
        "Espresso, house chocolate, steamed milk, whipped cream",
      price: "$5.75",
    },
  ],
  "Brewed Coffee": [
    {
      name: "House Drip",
      description: "Rotating single-origin, brewed fresh every hour",
      price: "$3.00",
    },
    {
      name: "Pour Over",
      description: "Hand-poured to order, your choice of origin",
      price: "$5.00",
    },
    {
      name: "Cold Brew",
      description: "Steeped 18 hours, impossibly smooth",
      price: "$4.50",
    },
    {
      name: "Cold Brew Flight",
      description: "Three origins, three tasting notes, one journey",
      price: "$8.00",
    },
  ],
  "Tea & Matcha": [
    {
      name: "Matcha Oat Latte",
      description: "Ceremonial-grade matcha, steamed oat milk, touch of vanilla",
      price: "$5.50",
    },
    {
      name: "Chai Latte",
      description: "House-spiced chai, steamed to silky perfection",
      price: "$5.00",
    },
    {
      name: "Hojicha Latte",
      description: "Roasted Japanese green tea, nutty and warming",
      price: "$5.50",
    },
    {
      name: "Loose Leaf Tea",
      description: "Ask about today's rotating selection",
      price: "$3.50",
    },
  ],
  "Pastries & Bites": [
    {
      name: "Almond Croissant",
      description: "Buttery, flaky, filled with house-made almond cream",
      price: "$4.50",
    },
    {
      name: "Banana Bread",
      description: "Baked daily, brown butter, walnuts optional",
      price: "$3.75",
    },
    {
      name: "Blueberry Scone",
      description: "Tender crumb finished with a bright lemon glaze",
      price: "$3.50",
    },
    {
      name: "Chocolate Chip Cookie",
      description: "Brown butter, Maldon sea salt, generous chips",
      price: "$3.00",
    },
    {
      name: "Everything Bagel",
      description: "House-baked, served with whipped cream cheese",
      price: "$3.50",
    },
  ],
  "Seasonal Specials": [
    {
      name: "Brown Sugar Cardamom Cortado",
      description: "Warm spice meets bold espresso, finished with brown sugar",
      price: "$5.75",
    },
    {
      name: "Honey Oat Cold Brew",
      description: "Raw honey, oat milk, cold brew on ice",
      price: "$5.50",
    },
    {
      name: "Rose Pistachio Latte",
      description: "Rosewater, pistachio cream, espresso -- delicate and surprising",
      price: "$6.00",
    },
  ],
};

export default function MenuPage() {
  return (
    <div className="bg-black min-h-screen">
      {/* Header */}
      <section className="pt-32 pb-20 px-8">
        <div className="max-w-4xl mx-auto">
          <p className="text-[10px] tracking-[0.35em] uppercase text-white/30 mb-8">
            Our Menu
          </p>
          <h1 className="font-serif text-6xl md:text-8xl leading-[0.85] tracking-tight text-white mb-8">
            What We
            <br />
            <span className="ml-12">Serve</span>
          </h1>
          <div className="w-16 h-[1px] bg-terracotta" />
        </div>
      </section>

      {/* Menu items */}
      <section className="pb-40 px-8">
        <div className="max-w-3xl mx-auto">
          {Object.entries(menu).map(([category, items]) => (
            <div key={category} className="mb-24">
              <h2 className="font-serif text-3xl md:text-4xl mb-12 pb-5 border-b border-white/[0.08] tracking-tight text-white">
                {category}
              </h2>
              <div>
                {items.map((item, i) => (
                  <div
                    key={i}
                    className="flex justify-between items-baseline gap-8 py-7 border-b border-white/[0.05] last:border-0 group"
                  >
                    <div>
                      <h3 className="font-serif text-xl text-white group-hover:text-terracotta transition-colors duration-300">
                        {item.name}
                      </h3>
                      <p className="text-sm text-white/30 mt-2 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                    <span className="text-white/50 font-serif text-lg shrink-0">
                      {item.price}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
