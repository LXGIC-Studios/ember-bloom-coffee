interface MenuItemProps {
  name: string;
  description: string;
  price: string;
}

export default function MenuItem({ name, description, price }: MenuItemProps) {
  return (
    <div className="flex justify-between items-baseline gap-8 py-7 border-b border-black/[0.08] last:border-0 group">
      <div>
        <h3 className="font-serif text-xl text-black group-hover:text-terracotta transition-colors duration-300">{name}</h3>
        <p className="text-sm text-gray mt-2 leading-relaxed">{description}</p>
      </div>
      <span className="text-black/70 font-serif text-lg shrink-0">{price}</span>
    </div>
  );
}
