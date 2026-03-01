interface MenuItemProps {
  name: string;
  description: string;
  price: string;
}

export default function MenuItem({ name, description, price }: MenuItemProps) {
  return (
    <div className="flex justify-between items-baseline gap-4 py-5 border-b border-black/10 last:border-0">
      <div>
        <h3 className="font-serif text-lg text-black">{name}</h3>
        <p className="text-sm text-gray mt-1">{description}</p>
      </div>
      <span className="text-black font-serif text-lg shrink-0">{price}</span>
    </div>
  );
}
