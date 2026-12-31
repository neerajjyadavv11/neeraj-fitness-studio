import { Metadata } from "next";
import ServicesSection from "@/components/landing/ServicesSection";
import MembershipPlans from "@/components/landing/MembershipPlans";

export const metadata: Metadata = {
  title: "Membership Plans | Neeraj Fitness",
  description: "Choose from our flexible membership plans — Starter, Pro, or Elite. Get access to structured workout splits, personal trainers, and Mumbai gym facilities.",
};

export default function MembershipPage() {
  return (
    <div className="pt-20">
      <MembershipPlans />
      <ServicesSection />
    </div>
  );
}
