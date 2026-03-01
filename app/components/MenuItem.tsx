interface MenuItemProps {
  name: string;
  description: string;
  price: string;
}

export default function MenuItem({ name, description, price }: MenuItemProps) {
  return (
    <div className="flex justify-between items-start gap-4 py-4 border-b border-brown/10 last:border-0">
      <div>
        <h3 className="font-serif text-lg text-brown">{name}</h3>
        <p className="text-sm text-brown-light mt-1">{description}</p>
      </div>
      <span className="text-terracotta font-serif text-lg shrink-0">{price}</span>
    </div>
  );
}
