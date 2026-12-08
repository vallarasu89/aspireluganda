import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';

const Home = lazy(() => import('./pages/Home/Home'));
const AutodeskSoftware = lazy(
  () => import('./pages/AutodeskSoftware/AutodeskSoftware'),
);
const TechnologySolutions = lazy(
  () => import('./pages/TechnologySolutions/TechnologySolutions'),
);
const About = lazy(() => import('./pages/About/About'));
const ConstructionInfrastructure = lazy(
  () => import('./pages/ConstructionInfrastructure/ConstructionInfrastructure'),
);
const EngineeringConstruction = lazy(
  () => import('./pages/EngineeringConstruction/EngineeringConstruction'),
);
const CorporateProcurement = lazy(
  () => import('./pages/CorporateProcurement/CorporateProcurement'),
);
const ImportersRegionalTraders = lazy(
  () => import('./pages/ImportersRegionalTraders/ImportersRegionalTraders'),
);
const CorporateNgo = lazy(() => import('./pages/CorporateNgo/CorporateNgo'));
const GovernmentPublicSector = lazy(
  () => import('./pages/GovernmentPublicSector/GovernmentPublicSector'),
);
const OilGasEnergy = lazy(
  () => import('./pages/OilGasEnergy/OilGasEnergy'),
);
const Clients = lazy(() => import('./pages/Clients/Clients'));
const Legal = lazy(() => import('./pages/Legal/Legal'));
const Contact = lazy(() => import('./pages/Contact/Contact'));
const IndustrialSupplies = lazy(
  () => import('./pages/IndustrialSupplies/IndustrialSupplies'),
);
const ManufacturingAssembly = lazy(
  () => import('./pages/ManufacturingAssembly/ManufacturingAssembly'),
);
const OfficeEventSupplies = lazy(
  () => import('./pages/OfficeEventSupplies/OfficeEventSupplies'),
);
const SecurityCommunications = lazy(() =>
  import('./pages/SecurityCommunications/SecurityCommunications').then((m) => ({
    default: m.SecurityCommunications,
  })),
);
const SoftwareLicensing = lazy(
  () => import('./pages/SoftwareLicensing/SoftwareLicensing'),
);
const RequestQuote = lazy(
  () => import('./pages/RequestQuote/RequestQuote'),
);
const Training = lazy(() => import('./pages/Training/Training'));
const CustomSoftware = lazy(
  () => import('./pages/CustomSoftware/CustomSoftware'),
);
const Logistics = lazy(() => import('./pages/Logistics/Logistics'));
const Partners = lazy(() => import('./pages/Partners/Partners'));

function PageSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading page"
      className="min-h-screen bg-[var(--color-background)]"
    >
      <div className="h-[40px] bg-[var(--color-primary)]" />
      <div className="h-[80px] bg-[var(--color-surface)] shadow-[var(--shadow-header)]" />
      <div className="h-[620px] animate-pulse bg-[var(--color-primary)]/90 lg:h-[700px]" />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <Suspense fallback={<PageSkeleton />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/autodesk-software" element={<AutodeskSoftware />} />
            <Route path="/technology-solutions" element={<TechnologySolutions />} />
            <Route
              path="/construction-infrastructure"
              element={<ConstructionInfrastructure />}
            />
            <Route
              path="/engineering-construction"
              element={<EngineeringConstruction />}
            />
            <Route
              path="/industries/engineering-construction"
              element={<EngineeringConstruction />}
            />
            <Route
              path="/corporate-procurement"
              element={<CorporateProcurement />}
            />
            <Route
              path="/importers-regional-traders"
              element={<ImportersRegionalTraders />}
            />
            <Route path="/corporate-ngo" element={<CorporateNgo />} />
            <Route path="/industries/corporate-ngo" element={<CorporateNgo />} />
            <Route
              path="/government-public-sector"
              element={<GovernmentPublicSector />}
            />
            <Route
              path="/industries/government-public-sector"
              element={<GovernmentPublicSector />}
            />
            <Route path="/oil-gas-energy" element={<OilGasEnergy />} />
            <Route path="/industries/oil-gas-energy" element={<OilGasEnergy />} />
            <Route path="/clients" element={<Clients />} />
            <Route path="/about/clients" element={<Clients />} />
            <Route path="/legal" element={<Legal />} />
            <Route path="/privacy-policy" element={<Legal />} />
            <Route path="/cookie-policy" element={<Legal />} />
            <Route path="/terms-of-use" element={<Legal />} />
            <Route
              path="/industrial-supplies"
              element={<IndustrialSupplies />}
            />
            <Route
              path="/manufacturing-assembly"
              element={<ManufacturingAssembly />}
            />
            <Route
              path="/industries/manufacturing-assembly"
              element={<ManufacturingAssembly />}
            />
            <Route
              path="/office-home-event"
              element={<OfficeEventSupplies />}
            />
            <Route
              path="/security-communications"
              element={<SecurityCommunications />}
            />
            <Route
              path="/software-licensing"
              element={<SoftwareLicensing />}
            />
            <Route path="/request-quote" element={<RequestQuote />} />
            <Route path="/training" element={<Training />} />
            <Route
              path="/custom-software-development"
              element={<CustomSoftware />}
            />
            <Route path="/logistics-services" element={<Logistics />} />
            <Route path="/partners" element={<Partners />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/request-a-quote" element={<Contact />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </MotionConfig>
  );
}
