
import React, { useState } from 'react';
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';

const StatItem = ({ end, label, prefix = '', suffix = '' }: { end: number, label: string, prefix?: string, suffix?: string }) => {
    const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.5 });
    const [hasAnimated, setHasAnimated] = useState(false);

    if (inView && !hasAnimated) {
        setHasAnimated(true);
    }
    
    return (
        <div ref={ref} className="text-center">
            <h3 className="text-4xl md:text-5xl font-bold text-brand-gold">
                {prefix}
                {hasAnimated ? <CountUp end={end} duration={2.5} separator="," /> : '0'}
                {suffix}
            </h3>
            <p className="text-gray-400 mt-2">{label}</p>
        </div>
    );
};


const Stats = () => {
  return (
    <section className="py-20 bg-brand-gray">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <StatItem end={450} suffix="+" label="Active Users" />
          <StatItem end={285000} prefix="$" label="Total Payouts" />
          <StatItem end={97} prefix="$" label="Avg Daily Profit" />
        </div>
      </div>
    </section>
  );
};

export default Stats;
