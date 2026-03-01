import type { Metadata } from "next";
import MenuItem from "../components/MenuItem";

export const metadata: Metadata = {
  title: "Menu | Ember & Bloom Coffee",
  description: "Explore our craft coffee menu — espresso drinks, brewed coffee, tea, pastries, and seasonal specials.",
};

const menu = {
  "Espresso Drinks": [
    { name: "Espresso", description: "Bold, rich, and perfectly pulled", price: "$3.50" },
    { name: "Americano", description: "Espresso + hot water, smooth and clean", price: "$4.00" },
    { name: "Cortado", description: "Equal parts espresso and steamed milk", price: "$4.50" },
    { name: "Lavender Latte", description: "House-made lavender syrup, espresso, steamed oat milk", price: "$5.75" },
    { name: "Cappuccino", description: "Classic foam-forward espresso drink", price: "$5.00" },
    { name: "Flat White", description: "Velvety microfoam over a double ristretto", price: "$5.25" },
    { name: "Mocha", description: "Espresso, house chocolate, steamed milk, whipped cream", price: "$5.75" },
  ],
  "Brewed Coffee": [
    { name: "House Drip", description: "Rotating single-origin, brewed fresh every hour", price: "$3.00" },
    { name: "Pour Over", description: "Hand-poured, your choice of origin", price: "$5.00" },
    { name: "Cold Brew", description: "Steeped 18 hours, smooth and bold", price: "$4.50" },
    { name: "Cold Brew Flight", description: "Three origins, three tasting notes", price: "$8.00" },
  ],
  "Tea": [
    { name: "Matcha Oat Latte", description: "Ceremonial-grade matcha with oat milk", price: "$5.50" },
    { name: "Chai Latte", description: "House-spiced chai, steamed milk", price: "$5.00" },
    { name: "Loose Leaf Tea", description: "Ask about today's selection", price: "$3.50" },
  ],
  "Pastries": [
    { name: "Almond Croissant", description: "Buttery, flaky, filled with almond cream", price: "$4.50" },
    { name: "Banana Bread", description: "House-baked daily, walnuts optional", price: "$3.75" },
    { name: "Blueberry Scone", description: "Tender crumb with a lemon glaze", price: "$3.50" },
    { name: "Chocolate Chip Cookie", description: "Brown butter, sea salt, generous chips", price: "$3.00" },
  ],
  "Seasonal Specials": [
    { name: "Brown Sugar Cardamom Cortado", description: "Warm spice meets bold espresso", price: "$5.75" },
    { name: "Honey Oat Cold Brew", description: "Raw honey, oat milk, cold brew on ice", price: "$5.50" },
    { name: "Rose Pistachio Latte", description: "Rosewater, pistachio cream, espresso", price: "$6.00" },
  ],
};

export default function MenuPage() {
  return (
    <div className="pt-28 pb-20 px-6">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-gold text-sm tracking-widest uppercase mb-4">Our Menu</p>
          <h1 className="font-serif text-4xl md:text-5xl mb-4">What We Serve</h1>
          <p className="text-brown-light">Crafted with care, poured with purpose.</p>
        </div>

        {Object.entries(menu).map(([category, items]) => (
          <div key={category} className="mb-12">
            <h2 className="font-serif text-2xl mb-2 text-terracotta">{category}</h2>
            <div>
              {items.map((item, i) => (
                <MenuItem key={i} {...item} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
