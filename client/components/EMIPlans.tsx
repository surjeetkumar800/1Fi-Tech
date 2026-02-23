'use client';

import { motion } from 'framer-motion';
import { Check, Info } from 'lucide-react';
import { EMIPlan } from '@/types';
import { cn } from '@/lib/utils'; // Assumes utils exists

interface EMIPlansProps {
    plans: EMIPlan[];
    selectedPlan: string | null; // _id of selected plan
    onSelect: (planId: string) => void;
    price: number;
}

export default function EMIPlans({ plans, selectedPlan, onSelect, price }: EMIPlansProps) {
    return (
        <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">EMI plans backed by mutual funds</h3>
            <div className="flex flex-col gap-3">
                {plans.map((plan) => {
                    const monthlyAmount = Math.round((price * (1 + (plan.interestRate / 100) * (plan.months / 12))) / plan.months);
                    // Basic calculation approximation. Real world logic might differ.
                    // Wait, if 0% interest, it's Price / Months.
                    // If interest, it's usually reducing balance, but asking says "backed by mutual funds" implies maybe simple interest or just display.
                    // I'll stick to simple PMT logic or just simple division for 0% and add interest for others.
                    // Actually, usually 10.5% interest means Total = Principal + (Principal * Rate * Time).
                    // Let's stick to the visual from the user: "₹4567 x 3 months".

                    const totalAmount = price + (plan.interestRate > 0 ? (price * (plan.interestRate / 100) * (plan.months / 12)) : 0);
                    const emi = Math.round(totalAmount / plan.months);

                    const isSelected = selectedPlan === plan._id;

                    return (
                        <motion.div
                            key={plan._id}
                            onClick={() => onSelect(plan._id)}
                            whileHover={{ scale: 1.01 }}
                            whileTap={{ scale: 0.99 }}
                            className={cn(
                                "relative cursor-pointer rounded-xl border-2 p-4 transition-all duration-200",
                                isSelected ? "border-blue-600 bg-blue-50/30" : "border-gray-100 bg-white hover:border-gray-200"
                            )}
                        >
                            <div className="flex items-center justify-between">
                                <div className="flex flex-col">
                                    <div className="flex items-baseline gap-2">
                                        <span className="text-lg font-bold text-gray-900">₹{emi.toLocaleString('en-IN')}</span>
                                        <span className="text-sm font-medium text-gray-500">x {plan.months} months</span>
                                    </div>
                                    {plan.cashback > 0 && (
                                        <span className="text-xs font-semibold text-green-600 mt-1 flex items-center gap-1">
                                            Additional cashback of ₹{plan.cashback.toLocaleString('en-IN')}
                                        </span>
                                    )}
                                </div>
                                <div className="flex flex-col items-end gap-1">
                                    <span className={cn("text-xs font-bold px-2 py-1 rounded-full", plan.interestRate === 0 ? "bg-green-100 text-green-700" : "bg-orange-100 text-orange-700")}>
                                        {plan.interestRate === 0 ? "0% interest" : `${plan.interestRate}% interest`}
                                    </span>

                                </div>
                            </div>

                            {isSelected && (
                                <div className="absolute top-2 right-2">
                                    <div className="bg-blue-600 rounded-full p-0.5">
                                        <Check size={12} className="text-white" />
                                    </div>
                                </div>
                            )}
                        </motion.div>
                    )
                })}
            </div>
        </div>
    );
}
