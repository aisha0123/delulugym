import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { MEMBERSHIP_PLANS } from '../data/gymData';
import { MembershipPlan } from '../types/gym';

interface MembershipSectionProps {
  onChoosePlan: (plan: MembershipPlan, billingCycle: 'monthly' | 'annual') => void;
}

export const MembershipSection: React.FC<MembershipSectionProps> = ({ onChoosePlan }) => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('monthly');

  return (
    <section id="plans" className="py-20 lg:py-28 bg-[#09090B] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#FF5500] mb-3">
              Membership Tiers
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white [text-wrap:balance]">
              Transparent Plans For Every Stage Of Commitment
            </h2>
          </div>

          <div
            role="group"
            aria-label="Billing interval toggle"
            className="inline-flex items-center gap-1 p-1.5 rounded-xl bg-[#121216] border border-white/10 self-start lg:self-auto"
          >
            <button
              type="button"
              onClick={() => setBillingCycle('monthly')}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                billingCycle === 'monthly'
                  ? 'bg-[#FF5500] text-white'
                  : 'text-[#A1A1AA] hover:text-white'
              }`}
            >
              Monthly Billing
            </button>
            <button
              type="button"
              onClick={() => setBillingCycle('annual')}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                billingCycle === 'annual'
                  ? 'bg-[#FF5500] text-white'
                  : 'text-[#A1A1AA] hover:text-white'
              }`}
            >
              Annual · Save 20%
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {MEMBERSHIP_PLANS.map((plan) => {
            const activePrice =
              billingCycle === 'monthly' ? plan.monthlyPrice : plan.annualPrice;

            return (
              <div
                key={plan.id}
                className={`rounded-2xl p-7 sm:p-8 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 ${
                  plan.featured
                    ? 'bg-[#16161C] border border-[#FF5500]/70'
                    : 'bg-[#121216] border border-white/10 hover:border-white/25'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-3">
                    <h3 className="font-display text-2xl font-bold tracking-wide text-white">
                      {plan.name}
                    </h3>
                    {plan.featured && (
                      <span className="text-xs font-semibold text-[#FF5500] whitespace-nowrap shrink-0">
                        Most Popular
                      </span>
                    )}
                  </div>

                  <p className="text-sm text-[#A1A1AA] leading-relaxed min-h-[42px]">
                    {plan.tagline}
                  </p>

                  <div className="mt-6 pb-6 border-b border-white/10 flex items-baseline gap-2">
                    <span className="font-display text-5xl font-bold text-white tabular-nums">
                      ${activePrice}
                    </span>
                    <span className="text-sm text-[#A1A1AA]">
                      / month {billingCycle === 'annual' ? '· billed yearly' : ''}
                    </span>
                  </div>

                  <ul className="mt-6 space-y-3.5">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-3 text-sm text-[#E4E4E7]"
                      >
                        <Check
                          className="w-4 h-4 text-[#FF5500] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onChoosePlan(plan, billingCycle)}
                  className={`mt-8 w-full py-3.5 px-5 rounded-lg text-sm font-semibold tracking-wide transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                    plan.featured
                      ? 'bg-[#FF5500] hover:bg-[#FF6B1A] text-white'
                      : 'bg-[#1C1C24] hover:bg-[#FF5500] text-white border border-white/10 hover:border-transparent'
                  }`}
                >
                  {plan.ctaLabel}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
