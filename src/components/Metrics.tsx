import { useRef } from "react";
import { useInView, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { NumberTicker } from "@/components/ui/number-ticker";
import { useLanguage } from "@/contexts/LanguageContext";

const Metrics = () => {
  const { t } = useLanguage();
  
  const stats = [
    {
      number: "+10",
      label: t('metrics.clientsServed'),
      description: t('metrics.clientsServedDesc')
    },
    {
      number: "300%",
      label: t('metrics.averageROI'),
      description: t('metrics.averageROIDesc')
    },
    {
      number: "$500,000",
      label: t('metrics.revenueGenerated'),
      description: t('metrics.revenueGeneratedDesc')
    },
    {
      number: "85%",
      label: t('metrics.clientRetention'),
      description: t('metrics.clientRetentionDesc')
    }
  ];

  const sectionRef = useRef<HTMLDivElement>(null);
  const start = useInView(sectionRef, { amount: 0.3, once: false });

  const getBarPercent = (_num: string): number => 100;

  return (
    <section id="metrics" className="py-20 md:py-32 bg-white dark:gradient-hero text-gray-900 dark:text-white min-h-screen section-scroll-fix">
      <div ref={sectionRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            {t('metrics.title')} <span className="text-converzia-lime">{t('metrics.subtitle')}</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            {t('metrics.description')}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* subtle animated glow */}
          <div className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 rounded-full bg-converzia-lime/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-converzia-lime/10 blur-3xl" />
          {stats.map((stat, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: false, amount: 0.4 }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
              className="text-center p-8 bg-white border border-gray-200 rounded-2xl hover:bg-gray-50 transition-smooth dark:bg-white/5 dark:border-white/10 dark:hover:bg-white/10 hover-safe hover-animation-safe z-10"
            >
              <div className="text-4xl md:text-5xl font-bold text-converzia-lime mb-2 inline-flex items-center gap-2 justify-center">
                {start && (
                  <NumberTicker
                    value={Number(String(stat.number).replace(/[^0-9.]/g, ""))}
                    startValue={0}
                    decimalPlaces={stat.number.includes(".") ? 1 : 0}
                    delay={index * 0.4}
                    className="text-converzia-lime"
                  />
                )}
                {/[+%]$/.test(stat.number) ? stat.number.slice(-1) : ""}
                <ArrowUpRight className="w-5 h-5 text-converzia-lime/80" />
              </div>
              <div className="text-xl font-semibold mb-2">
                {stat.label}
              </div>
              <div className="text-gray-600 dark:text-gray-300 text-sm">
                {stat.description}
              </div>
              {/* progress line */}
              <div className="mt-5 h-1 w-full bg-gray-200 dark:bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${getBarPercent(stat.number)}%` }}
                  viewport={{ once: false, amount: 0.6 }}
                  transition={{ duration: 1.2, delay: 0.3 + index * 0.2, ease: "easeOut" }}
                  className="h-full bg-converzia-lime rounded-full"
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional CTA */}
        <div className="text-center mt-16">
          <p className="text-lg text-gray-300 mb-6">
            {t('metrics.readyToBecome')}
          </p>
          <div className="inline-flex items-center space-x-2 font-semibold text-lg">
            <motion.span
              className="bg-gradient-to-r from-converzia-lime via-gray-800 to-converzia-lime bg-clip-text text-transparent dark:via-white/80"
              style={{ backgroundSize: '200% 100%', backgroundPosition: '0% 50%' }}
              animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
            >
              {t('metrics.joinCompanies')}
            </motion.span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Metrics;