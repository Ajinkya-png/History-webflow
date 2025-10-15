import { useState } from "react";
import { Button } from "@/components/ui/button";

const pricingData = {
  ticket: [
    {
      title: "ADULTS",
      price: "$90/YEAR",
      description: "We accept cash, credit/debit cards, and online payments.",
    },
    {
      title: "SENIORS (65+)",
      price: "$590/YEAR",
      description: "We accept cash, credit/debit cards, and online payments.",
    },
    {
      title: "STUDENTS",
      price: "$190/YEAR",
      description: "We accept cash, credit/debit cards, and online payments.",
    },
  ],
  membership: [
    {
      title: "INDIVIDUAL",
      price: "$120/YEAR",
      description: "Full access for one adult, plus exclusive event invitations.",
    },
    {
      title: "DUO",
      price: "$200/YEAR",
      description: "Full access for two adults, perfect for couples and friends.",
    },
    {
      title: "FAMILY",
      price: "$350/YEAR",
      description: "Full access for two adults and up to four children and free dinner",
    },
  ],
};


export const Pricing = () => {
  const [activePlan, setActivePlan] = useState<"ticket" | "membership">("ticket");

  const plansToShow = pricingData[activePlan];

  return (
    <section 
      className="bg-white bg-about bg-left-top bg-repeat"
      style={{ backgroundSize: '400px' }}
    >
      <div className="mx-auto max-w-7xl">
        {/* Toggle Buttons */}
        <div className="flex justify-start mb-16">
          <div className="bg-gray-100 rounded-full flex items-center">
            <button
              onClick={() => setActivePlan("ticket")}
              className={`px-12 py-3 rounded-full text-md transition-colors duration-300 ${
                activePlan === "ticket" ? "bg-primary text-black" : "text-gray-600"
              }`}
            >
              Ticket
            </button>
            <button
              onClick={() => setActivePlan("membership")}
              className={`px-10 py-3 rounded-full text-md transition-colors duration-300 ${
                activePlan === "membership" ? "bg-primary text-black" : "text-gray-600"
              }`}
            >
              Membership
            </button>
          </div>
        </div>

        {/* Pricing Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8">
          {plansToShow.map((plan, index) => (
            <div 
              key={plan.title} 
              className={`text-start p-8 ${index > 0 ? 'md:border-l md:border-dashed md:border-gray-300' : ''}`}
            >
              <h3 className="text-xl font-normal text-[#4B423A] tracking-wider uppercase">
                {plan.title}
              </h3>
              <p className="mt-6 text-4xl font-normal text-[#4B423A] font-aboreto">
                {plan.price}
              </p>
              <p className="mt-8 text-gray-600 text-base">
                {plan.description}
              </p>
              <Button className="mt-10 bg-black text-white hover:bg-gray-800 rounded-full px-10 py-6 text-sm font-semibold tracking-widest">
                EXPLORE MORE
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
