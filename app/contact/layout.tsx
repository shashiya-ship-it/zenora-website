
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact ZENORA | Website Development Sri Lanka",
  description:
    "Get in touch with ZENORA for professional website development, e-commerce solutions and custom web projects in Sri Lanka. Discuss your project with us.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
