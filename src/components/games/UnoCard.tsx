import { UnoCard as UnoCardType } from "@/types/uno";
import { cn } from "@/lib/utils";

interface UnoCardProps {
  card: UnoCardType;
  onClick?: () => void;
  className?: string;
  isPlayable?: boolean;
  size?: "sm" | "md" | "lg";
}

const colorMap = {
  red: "bg-gradient-to-br from-red-500 to-red-700",
  yellow: "bg-gradient-to-br from-yellow-400 to-yellow-600",
  green: "bg-gradient-to-br from-green-500 to-green-700",
  blue: "bg-gradient-to-br from-blue-500 to-blue-700",
  wild: "bg-gradient-to-br from-purple-600 via-pink-600 to-orange-600",
};

const sizeMap = {
  sm: "w-16 h-24",
  md: "w-20 h-28",
  lg: "w-24 h-36",
};

export function UnoCard({ card, onClick, className, isPlayable = false, size = "md" }: UnoCardProps) {
  const getCardDisplay = () => {
    if (card.type === "wild") return "W";
    if (card.type === "wild-draw4") return "+4";
    if (card.type === "skip") return "⊘";
    if (card.type === "reverse") return "⟲";
    if (card.type === "draw2") return "+2";
    return card.type;
  };

  return (
    <div
      onClick={isPlayable ? onClick : undefined}
      className={cn(
        sizeMap[size],
        "rounded-2xl border-4 border-white shadow-xl relative overflow-hidden",
        colorMap[card.color],
        isPlayable && "cursor-pointer hover:scale-110 hover:-translate-y-2 transition-all duration-200",
        !isPlayable && "opacity-60",
        className
      )}
    >
      <div className="absolute inset-0 bg-white/10 backdrop-blur-sm rounded-xl m-2">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-white font-display font-bold text-4xl drop-shadow-lg">
            {getCardDisplay()}
          </div>
        </div>
        
        <div className="absolute top-2 left-2 text-white font-display font-bold text-sm">
          {getCardDisplay()}
        </div>
        
        <div className="absolute bottom-2 right-2 text-white font-display font-bold text-sm rotate-180">
          {getCardDisplay()}
        </div>
      </div>
    </div>
  );
}

export function CardBack({ size = "md", className, onClick }: { size?: "sm" | "md" | "lg"; className?: string; onClick?: () => void }) {
  return (
    <div
      onClick={onClick}
      className={cn(
        sizeMap[size],
        "rounded-2xl border-4 border-white shadow-xl bg-gradient-to-br from-gray-800 to-gray-900",
        className,
        onClick && "cursor-pointer"
      )}
    >
      <div className="absolute inset-0 flex items-center justify-center m-2 bg-primary/20 rounded-xl">
        <span className="text-4xl">🎮</span>
      </div>
    </div>
  );
}