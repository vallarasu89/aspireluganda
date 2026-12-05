import { motion, useReducedMotion } from 'framer-motion';
import formaCloudBadgeIcon from '../../assets/icons/autodesk/forma-cloud-badge.svg';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { ProductTileCard } from '../../components/common/ProductTileCard';
import { FORMA_PRODUCTS } from '../../constants/autodeskData';

export function AutodeskFormaSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="autodesk-forma"
      aria-labelledby="forma-heading"
      className="border-b border-[#e5e7eb] bg-[#f8f9fb] py-12 lg:py-16"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-8 px-4 sm:px-8 lg:gap-10">
        <FadeInView className="flex flex-col items-center gap-6 border-b border-[#e5e7eb] pb-6 text-center">
          <div className="mx-auto flex max-w-[672px] flex-col items-center gap-2">
            <div className="inline-flex items-center gap-2 rounded-[6px] border border-[#112587]/15 bg-white px-3 py-1 shadow-xs">
              <img
                src={formaCloudBadgeIcon}
                alt=""
                width={13.33}
                height={10.67}
                aria-hidden="true"
              />
              <span className="font-[var(--font-body)] text-[11.5px] font-bold uppercase leading-[16px] tracking-[0.8px] text-[#112587]">
                Cloud-Native Early Planning Solution
              </span>
            </div>

            <h2
              id="forma-heading"
              className="mt-1 font-[var(--font-heading)] text-[24px] font-bold leading-[1.2] tracking-[-0.025em] text-[#161b2a] sm:text-[34px] lg:text-[40px]"
            >
              Autodesk Forma
            </h2>

            <p className="pt-1 font-[var(--font-body)] text-[14.5px] font-normal leading-[24px] text-[#4b5563] sm:text-[16px] sm:leading-[27px]">
              Harness real-time AI-powered analytics to design sustainable,
              high-performing urban developments from the initial conceptual stage.
              Seamlessly connect to Revit for continuous BIM execution.
            </p>
          </div>

          <motion.aside
            whileHover={prefersReducedMotion ? undefined : { y: -4 }}
            transition={{ type: 'spring', stiffness: 280, damping: 24 }}
            className="relative mx-auto w-full max-w-[672px] overflow-hidden rounded-[12px] border border-[#e5e7eb] border-l-[3px] border-l-[#112587] bg-white p-5 text-left shadow-[0_1px_2px_rgba(15,23,42,0.04),0_10px_28px_-12px_rgba(15,23,42,0.1)] sm:p-6"
          >
            <h3 className="font-[var(--font-heading)] text-[17px] font-bold leading-[24px] text-[#112587]">
              Why Forma for Uganda?
            </h3>
            <p className="mt-1.5 font-[var(--font-body)] text-[14.5px] font-normal leading-[23px] text-[#4b5563]">
              Rapidly model urban heat island impact, Kampala solar exposure, natural
              ventilation corridors, and land-use efficiency before breaking ground.
            </p>
          </motion.aside>
        </FadeInView>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FORMA_PRODUCTS.map((product, index) => (
            <FadeInView key={product.id} delay={index * 0.05} className="flex">
              <div className="w-full">
                <ProductTileCard
                  item={product}
                  iconBoxSize="md"
                  paddingClass="p-6"
                  variant="light"
                />
              </div>
            </FadeInView>
          ))}
        </div>
      </div>
    </section>
  );
}
