import { cn } from "@/lib/utils"

interface BadgeProps {
  children: React.ReactNode
  variant?: "lime" | "dark" | "outline" | "red" | "amber"
  className?: string
}

export function Badge({ children, variant = "dark", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "tag-pill",
        {
          "bg-qf-lime text-qf-black": variant === "lime",
          "bg-white/10 text-qf-white": variant === "dark",
          "border border-white/20 text-qf-gray-400": variant === "outline",
          "bg-red-500/20 text-red-400": variant === "red",
          "bg-amber-500/20 text-amber-400": variant === "amber",
        },
        className
      )}
    >
      {children}
    </span>
  )
}
