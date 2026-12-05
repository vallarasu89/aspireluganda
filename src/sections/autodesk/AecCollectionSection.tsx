import { useState } from 'react';
import { Play } from 'lucide-react';
import { ProductTileCard } from '../../components/common/ProductTileCard';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { AEC_PRODUCTS } from '../../constants/autodeskData';

const AEC_SHOWCASE_ITEMS = [
  {
    id: 'revit',
    name: 'Revit',
    tagline: 'Multidisciplinary BIM for Architecture, Structure & MEP',
    videoId: 'k7J6g8wG2K4',
    highlights: ['3D Parametric Modeling', 'Clash-Free MEP Coordination', 'Automated Schedules & Sheets'],
  },
  {
    id: 'autocad',
    name: 'AutoCAD Specialized',
    tagline: 'Precision 2D Drafting & 3D CAD with Industry Toolsets',
    videoId: 'f4S7xH2_1sQ',
    highlights: ['Architecture & Electrical Toolsets', 'DWG Compare & Web/Mobile', 'Automated Layering & Blocks'],
  },
  {
    id: 'civil-3d',
    name: 'Civil 3D',
    tagline: 'Civil Infrastructure Design, Corridors & Earthworks',
    videoId: 'R8pL3xK9mN0',
    highlights: ['Road & Highway Corridors', 'Grading & Earthwork Volumes', 'Storm & Sanitary Networks'],
  },
  {
    id: 'infraworks',
    name: 'InfraWorks',
    tagline: 'Geospatial 3D Site Context & Concept Engineering',
    videoId: 'T2mN9vK4pL8',
    highlights: ['GIS & Reality Capture Context', 'Bridge & Roadway Concepts', 'Stakeholder Visual Flythroughs'],
  },
] as const;

export function AecCollectionSection() {
  const [selectedId, setSelectedId] = useState<string>(AEC_SHOWCASE_ITEMS[0].id);
  const [isPlaying, setIsPlaying] = useState(false);
  const activeItem = AEC_SHOWCASE_ITEMS.find((item) => item.id === selectedId) ?? AEC_SHOWCASE_ITEMS[0];
  return (
    <section
      id="aec-collection"
      aria-labelledby="aec-heading"
      className="border-b border-[#e5e7eb] bg-white py-12 lg:py-16"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-8 px-4 sm:px-8 lg:gap-10">
        <FadeInView className="flex flex-col items-center border-b border-[#e5e7eb] pb-6 text-center">
          <div className="mx-auto flex max-w-[672px] flex-col items-center gap-2">
            <div className="flex items-center justify-center gap-2.5">
              <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
              <p className="font-[var(--font-body)] text-[11.5px] font-bold uppercase leading-[16px] tracking-[1.4px] text-[#112587]">
                ARCHITECTURE, ENGINEERING &amp; CONSTRUCTION
              </p>
              <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
            </div>
            <h2
              id="aec-heading"
              className="font-[var(--font-heading)] text-[24px] font-bold leading-[1.2] tracking-[-0.025em] text-[#161b2a] sm:text-[34px] lg:text-[40px]"
            >
              Autodesk AEC Collection
            </h2>
            <p className="font-[var(--font-body)] text-[14.5px] font-normal leading-[24px] text-[#4b5563] sm:text-[16px] sm:leading-[27px]">
              The comprehensive BIM and CAD software suite for building design, civil
              infrastructure, and construction coordination across East Africa&apos;s
              leading commercial and public works projects.
            </p>

            <a
              href="#autodesk-quote-form"
              className="mt-2 inline-flex h-11 w-full shrink-0 items-center justify-center rounded-[6px] bg-[#e8c265] px-6 font-[var(--font-heading)] text-[14px] font-semibold text-[#161b2a] shadow-sm transition-colors hover:bg-[#dfb54d] sm:w-auto"
            >
              Get an AEC Collection quote
            </a>
          </div>
        </FadeInView>

        <FadeInView>
          <div className="overflow-hidden rounded-2xl border border-[#e5e7eb] bg-[#0f172a] text-white shadow-sm">
            <div className="grid lg:grid-cols-12">
              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
                <div>
                  <span className="inline-block rounded-full border border-[#e8c265]/30 bg-[#e8c265]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[1px] text-[#e8c265]">
                    Software in Action
                  </span>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {AEC_SHOWCASE_ITEMS.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setSelectedId(item.id);
                          setIsPlaying(false);
                        }}
                        className={`rounded-lg px-3 py-1.5 text-[12.5px] font-semibold transition-colors ${
                          item.id === activeItem.id
                            ? 'bg-[#e8c265] text-[#161b2a]'
                            : 'bg-white/10 text-slate-200 hover:bg-white/20'
                        }`}
                      >
                        {item.name}
                      </button>
                    ))}
                  </div>
                  <h3 className="mt-5 font-[var(--font-heading)] text-[20px] font-bold leading-[1.3] text-white sm:text-[24px]">
                    {activeItem.tagline}
                  </h3>
                  <ul className="mt-4 space-y-2 text-[13.5px] text-slate-300">
                    {activeItem.highlights.map((point) => (
                      <li key={point} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#e8c265]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="relative aspect-video w-full bg-slate-950 lg:col-span-7 lg:aspect-auto lg:min-h-[300px]">
                {isPlaying ? (
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${activeItem.videoId}?autoplay=1&rel=0`}
                    title={`${activeItem.name} overview video`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="h-full w-full border-0"
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => setIsPlaying(true)}
                    className="group relative flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#112587]/80 via-[#0f172a] to-slate-950 p-6 text-center"
                    aria-label={`Play ${activeItem.name} overview video`}
                  >
                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#e8c265] text-[#161b2a] shadow-lg transition-transform duration-200 group-hover:scale-110">
                      <Play className="ml-1 h-7 w-7 fill-current" />
                    </span>
                    <span className="font-[var(--font-heading)] text-[15px] font-semibold text-white">
                      Watch {activeItem.name} Workflow Preview
                    </span>
                    <span className="text-[12.5px] text-slate-300">
                      Short overview of UI, 3D modeling &amp; deliverables
                    </span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </FadeInView>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {AEC_PRODUCTS.map((product, index) => (
            <FadeInView key={product.id} delay={(index % 4) * 0.05} className="flex">
              <div className="w-full">
                <ProductTileCard
                  item={product}
                  iconBoxSize="md"
                  showArrow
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
