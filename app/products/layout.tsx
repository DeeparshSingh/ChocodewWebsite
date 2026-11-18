import type { Metadata } from "next";

// The products page is a client component, so its metadata lives here.
export const metadata: Metadata = {
  title: "Products",
  description:
    "Beverage vending machines, drink premixes and water dispensers from Chocodew, built for workplaces across India.",
  alternates: { canonical: "/products" },
};

export default function ProductsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
