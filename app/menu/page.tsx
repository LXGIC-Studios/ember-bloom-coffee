import Navigation from "../components/Navigation";
import Footer from "../components/Footer";

const menu = [
  {
    category: "Espresso Drinks",
    items: [
      { name: "Espresso", price: "3.00", desc: "Rich, bold, and beautifully pulled" },
      { name: "Americano", price: "4.00", desc: "Espresso with hot water" },
      { name: "Latte", price: "5.50", desc: "Espresso with steamed milk" },
      { name: "Cappuccino", price: "5.00", desc: "Equal parts espresso, steamed milk, and foam" },
      { name: "Cortado", price: "4.50", desc: "Espresso cut with a splash of warm milk" },
      { name: "Flat White", price: "5.50", desc: "Velvety microfoam over a double shot" },
    ],
  },
  {
    category: "Brewed Coffee",
    items: [
      { name: "House Blend", price: "3.00", desc: "Our signature medium roast" },
      { name: "Single Origin", price: "4.00", desc: "Rotating selection, ask your barista" },
      { name: "Pour Over", price: "5.00", desc: "Hand-poured to perfection" },
      { name: "Cold Brew", price: "4.50", desc: "Steeped 18 hours for smooth richness" },
      { name: "Nitro Cold Brew", price: "5.50", desc: "Creamy, cascading cold brew on tap" },
    ],
  },
  {
    category: "Tea & Matcha",
    items: [
      { name: "English Breakfast", price: "3.50", desc: "Classic black tea, full-bodied" },
      { name: "Earl Grey", price: "3.50", desc: "Bergamot-infused black tea" },
      { name: "Chamomile", price: "3.50", desc: "Gentle and calming herbal" },
      { name: "Matcha Latte", price: "6.00", desc: "Ceremonial grade matcha with your choice of milk" },
      { name: "Chai Latte", price: "5.50", desc: "House-spiced chai with steamed milk" },
    ],
  },
  {
    category: "Pastries & Bites",
    items: [
      { name: "Croissant", price: "3.50", desc: "Buttery, flaky, baked fresh daily" },
      { name: "Almond Croissant", price: "4.50", desc: "Filled with almond cream and topped with sliced almonds" },
      { name: "Banana Bread", price: "4.00", desc: "Moist, warm, and lightly spiced" },
      { name: "Blueberry Muffin", price: "3.75", desc: "Bursting with wild blueberries" },
      { name: "Scone", price: "3.50", desc: "Rotating flavors, ask your barista" },
    ],
  },
  {
    category: "Seasonal Specials",
    items: [
      { name: "Lavender Latte", price: "6.50", desc: "Espresso with oat milk and house-made lavender syrup" },
      { name: "Pumpkin Spice", price: "6.00", desc: "Fall favorite with real pumpkin and warm spices" },
      { name: "Peppermint Mocha", price: "6.50", desc: "Winter warmer with dark chocolate and peppermint" },
    ],
  },
];

export default function MenuPage() {
  return (
    <>
      <Navigation />
      <main className="bg-cream min-h-screen pt-32 pb-24 px-6">
        <div className="max-w-2xl mx-auto">
          <h1 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl text-center mb-4">
            Menu
          </h1>
          <p className="text-center text-sm text-brown/50 mb-16 tracking-widest uppercase">
            Craft coffee &amp; bites
          </p>
          {menu.map((section) => (
            <div key={section.category} className="mb-16">
              <h2 className="font-[family-name:var(--font-playfair)] text-2xl md:text-3xl mb-8 text-center">
                {section.category}
              </h2>
              <div className="space-y-5">
                {section.items.map((item) => (
                  <div key={item.name}>
                    <div className="flex items-baseline">
                      <span className="font-[family-name:var(--font-playfair)] text-base md:text-lg">
                        {item.name}
                      </span>
                      <span className="dotted-leader" />
                      <span className="text-sm text-terracotta">${item.price}</span>
                    </div>
                    <p className="text-sm text-brown/50 mt-1 pl-0.5">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
