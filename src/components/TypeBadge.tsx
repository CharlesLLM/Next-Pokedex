import Image from 'next/image';
import { Type } from '@/types/pokemon';

interface TypeBadgeProps {
  type: Type;
}

export function TypeBadge({ type }: TypeBadgeProps) {
  return (
    <div
      className={`text-black bg-white flex items-center gap-1.5 rounded-full border border-gray-200 shadow-sm capitalize px-3 py-1.5 text-sm`}
    >
      <Image
        src={type.image}
        alt={type.name}
        width={16}
        height={16}
        className="object-contain"
      />
      <span>{type.name}</span>
    </div>
  );
}
