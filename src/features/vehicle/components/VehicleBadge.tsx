import { VehicleType } from "@/src/lib/types";

interface VehicleBadgeProps {
  type: VehicleType;
}

const typeColors: Record<VehicleType, string> = {
  Económico: "bg-green-100 text-green-700",
  Compacto: "bg-blue-100 text-blue-700",
  Sedán: "bg-purple-100 text-purple-700",
  SUV: "bg-orange-100 text-orange-700",
  Camioneta: "bg-yellow-100 text-yellow-700",
  Lujo: "bg-amber-100 text-amber-700",
  Deportivo: "bg-red-100 text-red-700",
  Minivan: "bg-cyan-100 text-cyan-700",
};

export const VehicleBadge: React.FC<VehicleBadgeProps> = ({ type }) => (
  <span
    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${typeColors[type]}`}
  >
    {type}
  </span>
);