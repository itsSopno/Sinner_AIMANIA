// Redesigned with unslop by Damir Sokolovsky (@heydamir), CC BY 4.0
import React from 'react';
import { Link } from 'react-router';

const plans = [
    {
        title: 'Buy models',
        items: ['Verified AI models', 'Developer documentation', '24/7 integration support'],
        action: { label: 'Browse models', to: '/MODEL' },
    },
    {
        title: 'Sell models',
        items: ['Train and sell your models', 'Keep 80% of each sale (AIMANIA takes 20%)', 'Analytics dashboard'],
        action: { label: 'Join network', to: '/login' },
    },
];

const EcosystemSection = () => (
    <section className="bg-[#f4f4e8] px-6 py-16 font-sans text-[#171714] md:px-8 md:py-24">
        <div className="mx-auto max-w-6xl">
            <h2 className="text-4xl font-medium leading-[1.15] tracking-tight md:text-6xl">
                Our <span className="bg-[#c3fb12] px-1">ecosystem</span>
            </h2>

            <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2">
                {plans.map((plan) => (
                    <div key={plan.title} className="flex flex-col rounded-xl border border-[#171714]/10 bg-white p-6 md:p-8">
                        <h3 className="text-3xl font-medium tracking-tight">{plan.title}</h3>

                        <ul className="mb-8 mt-6 border-t border-[#171714]">
                            {plan.items.map((item) => (
                                <li key={item} className="flex items-start gap-3 border-b border-[#171714]/10 py-4">
                                    <span aria-hidden="true" className="mt-1.5 h-3 w-3 shrink-0 border border-[#171714] bg-[#c3fb12]" />
                                    {item}
                                </li>
                            ))}
                        </ul>

                        <Link
                            to={plan.action.to}
                            className="mt-auto inline-flex h-12 items-center self-start rounded-lg bg-[#171714] px-6 text-sm font-medium text-[#f4f4e8] transition-colors duration-150 hover:bg-[#33332e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171714]"
                        >
                            {plan.action.label}
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    </section>
);

export default EcosystemSection;