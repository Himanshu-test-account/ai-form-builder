import React from "react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Button } from "./ui/button";
import { PricingPlan, pricingPlan } from "@/lib/planingplan";
import { Badge } from "./ui/badge";

interface PricingPageProps {
  userId?: string;
}

const PricingPage: React.FC<PricingPageProps> = ({ userId }) => {
  // Handle invalid or missing plan data
  if (!pricingPlan || !Array.isArray(pricingPlan) || pricingPlan.length === 0) {
    return (
      <div className="text-center py-10 text-gray-500">
        No pricing plans available at the moment.
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      {/* Header Section */}
      <div className="text-center mb-16">
        <h1 className="font-extrabold text-3xl md:text-4xl mb-2">
          Plans and Pricing
        </h1>
        <p className="text-gray-500 mb-2">
          Choose the plan that fits your needs and scale with confidence.
        </p>
        {userId && <p className="text-sm text-gray-400">Logged in as: {userId}</p>}
      </div>

      {/* Pricing Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
        {pricingPlan.map((plan: PricingPlan, index: number) => {
          const isEnterprise = plan.level === "Enterprise";
          const isPro = plan.level === "Pro";

          return (
            <Card
              key={index}
              className={`w-full max-w-sm flex flex-col justify-between border ${
                isEnterprise ? "bg-[#1c1c1c] text-white border-gray-700" : ""
              }`}
            >
              {/* Header */}
              <CardHeader className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CardTitle>{plan.level}</CardTitle>
                  {isPro && (
                    <Badge className="rounded-full bg-orange-600 text-white">
                      🔥 Popular
                    </Badge>
                  )}
                </div>
                <Button variant="link" className="text-sm">
                  Sign Up
                </Button>
              </CardHeader>

              {/* Content */}
              <CardContent className="flex-1">
                <p className="text-3xl font-bold mb-4">{plan.price}</p>
                <ul className="space-y-2">
                  {plan.services.map((service: string, i: number) => (
                    <li key={i} className="flex items-center">
                      <span className="text-green-500 mr-2">✔</span>
                      {service}
                    </li>
                  ))}
                </ul>
              </CardContent>

              {/* Footer */}
              <CardFooter>
                <Button
                  variant={isEnterprise ? "secondary" : "outline"}
                  className={`w-full ${
                    isEnterprise
                      ? "text-black bg-white hover:bg-gray-200"
                      : ""
                  }`}
                >
                  Get Started with {plan.level}
                </Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default PricingPage;
