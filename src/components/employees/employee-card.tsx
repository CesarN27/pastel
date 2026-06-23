import { Star, Circle } from "lucide-react";

type Props = {
  name: string;
  role: string;
  rating: number;
  services: number;
  online: boolean;
};

export default function EmployeeCard({
  name,
  role,
  rating,
  services,
  online,
}: Props) {
  return (
    <div
      className="
      bg-zinc-950
      border
      border-zinc-800
      rounded-3xl
      p-6
      hover:border-yellow-500/40
      transition-all
      "
    >
      <div className="flex items-center gap-4">
        <div
          className="
          h-14
          w-14
          rounded-full
          bg-gradient-to-br
          from-yellow-500
          to-yellow-700
          "
        />

        <div>
          <h3 className="font-semibold text-white">
            {name}
          </h3>

          <p className="text-zinc-400 text-sm">
            {role}
          </p>
        </div>
      </div>

      <div className="mt-5 space-y-3">
        <div className="flex items-center gap-2">
          <Star
            size={16}
            className="text-yellow-500"
          />

          <span>{rating}</span>
        </div>

        <div>
          <span className="text-zinc-400">
            Services:
          </span>{" "}
          {services}
        </div>

        <div className="flex items-center gap-2">
          <Circle
            size={12}
            fill={
              online ? "#22c55e" : "#ef4444"
            }
            className={
              online
                ? "text-green-500"
                : "text-red-500"
            }
          />

          <span>
            {online
              ? "Online"
              : "Offline"}
          </span>
        </div>
      </div>
    </div>
  );
}