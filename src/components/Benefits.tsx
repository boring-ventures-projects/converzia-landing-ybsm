import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import { Features } from "@/components/ui/features-8";

const Benefits = () => {
  const { t } = useLanguage();

  return (
    <section className="pt-16 pb-8 bg-gray-50 dark:bg-zinc-950 relative section-scroll-fix" id="benefits">
      <div className="absolute inset-0 pointer-events-none opacity-[0.06] dark:opacity-[0.12] bg-[radial-gradient(600px_220px_at_15%_0%,hsl(var(--converzia-lime))_0%,transparent_60%)]" />
      <div className="absolute inset-0 pointer-events-none opacity-[0.04] dark:opacity-[0.08] bg-[radial-gradient(520px_200px_at_90%_100%,hsl(var(--converzia-lime))_0%,transparent_65%)]" />
      {/* Patrón geométrico sutil (líneas diagonales) */}
      <div className="absolute inset-0 pointer-events-none [background-image:linear-gradient(120deg,rgba(0,0,0,0.035)_1px,transparent_1px)] [background-size:24px_24px] dark:[background-image:linear-gradient(120deg,rgba(255,255,255,0.05)_1px,transparent_1px)]" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mb-6"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-converzia-dark dark:text-white mb-4">
            {t('benefits.title')} <span className="text-converzia-lime">{t('benefits.subtitle')}</span>
          </h2>
          <p className="text-base md:text-lg text-gray-600 dark:text-muted-foreground max-w-2xl mx-auto">
            {t('benefits.description')}
          </p>
        </motion.div>

        {/* Features Section */}
        <div className="mt-2">
          <Features
            items={[
              {
                title: t('benefits.guaranteedGrowth.title'),
                description: t('benefits.guaranteedGrowth.desc'),
              },
              {
                title: t('benefits.precisionTargeting.title'),
                description: t('benefits.precisionTargeting.desc'),
              },
              {
                title: t('benefits.fastImplementation.title'),
                description: t('benefits.fastImplementation.desc'),
              },
              {
                title: t('benefits.riskFreePartnership.title'),
                description: t('benefits.riskFreePartnership.desc'),
              },
              {
                title: t('benefits.dedicatedTeam.title'),
                description: t('benefits.dedicatedTeam.desc'),
              },
              {
                title: t('benefits.realTimeAnalytics.title'),
                description: t('benefits.realTimeAnalytics.desc'),
              },
            ]}
          />
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mt-12"
        >
          <h3 className="text-2xl md:text-3xl font-bold text-converzia-dark dark:text-white mb-4">
            {t('benefits.cta.title')}
          </h3>
          <p className="text-base md:text-lg text-gray-600 dark:text-muted-foreground max-w-2xl mx-auto mb-8">
            {t('benefits.cta.description')}
          </p>
          
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.2 }}
          >
            <button
              onClick={() => window.open('https://tally.so/r/wz96QR', '_blank')}
              className="bg-converzia-lime text-converzia-dark font-bold text-lg px-8 py-4 rounded-xl hover:bg-converzia-lime/90 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              {t('benefits.cta.schedule')}
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Benefits;