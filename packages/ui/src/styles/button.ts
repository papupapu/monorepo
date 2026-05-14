export type Variant = "primary" | "secondary" | "danger" | "ghost";
export type Size = "xs" | "sm" | "md" | "lg";

export const variantClasses: Record<Variant, string> = {
  primary: "bg-gray-dark border-gray-dark text-white hover:bg-gray-mid hover:border-gray-mid active:bg-black active:border-black focus-visible:ring-gray-dark",
  secondary: "bg-white border-gray-light text-gray-dark hover:bg-gray-light hover:border-gray-mid active:bg-gray-mid active:border-gray-mid active:text-white focus-visible:ring-gray-mid",
  danger: "bg-red border-red text-white hover:bg-red-dark hover:border-red-dark active:bg-red-darker active:border-red-darker focus-visible:ring-red",
  ghost: "bg-transparent border-transparent text-gray-dark hover:bg-gray-light hover:border-gray-light active:bg-gray-mid active:border-gray-mid active:text-white focus-visible:ring-gray-mid",
};
