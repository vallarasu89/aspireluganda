import aecAutocadIcon from '../assets/icons/autodesk/aec-autocad.svg';
import aecCivil3dIcon from '../assets/icons/autodesk/aec-civil3d.svg';
import aecFormaIcon from '../assets/icons/autodesk/aec-forma.svg';
import aecNavisworksIcon from '../assets/icons/autodesk/aec-navisworks.svg';
import aecRevitIcon from '../assets/icons/autodesk/aec-revit.svg';
import pdmcInventorIcon from '../assets/icons/autodesk/pdmc-inventor.svg';
import type {
  TrainingBenefitItem,
  TrainingCourseItem,
  TrainingProcessStep,
} from '../types/training';

export const TRAINING_OVERVIEW_POINTS: string[] = [
  'Autodesk software onboarding and workflow guidance for licensed teams',
  'Practical, application-focused sessions built around active project files',
  'Available on request for organisations, project teams, and professionals',
];

export const TRAINING_COURSES: TrainingCourseItem[] = [
  {
    id: 'autocad',
    title: 'AutoCAD',
    category: '2D & 3D CAD Drafting',
    description:
      'Practical drafting, layering, standards, and drawing production workflows for architectural, civil, and engineering teams.',
    icon: aecAutocadIcon,
    iconWidth: 28,
    iconHeight: 28,
    format: 'On Request · Tailored to Team',
  },
  {
    id: 'revit',
    title: 'Autodesk Revit',
    category: 'BIM & Architectural / MEP Design',
    description:
      'Building Information Modelling workflows covering architectural, structural, and MEP coordination on active project models.',
    icon: aecRevitIcon,
    iconWidth: 28,
    iconHeight: 28,
    format: 'On Request · Tailored to Team',
  },
  {
    id: 'civil-3d',
    title: 'Autodesk Civil 3D',
    category: 'Civil & Infrastructure Design',
    description:
      'Site grading, corridor modelling, road alignment, and surveying data integration for civil infrastructure engineers.',
    icon: aecCivil3dIcon,
    iconWidth: 28,
    iconHeight: 28,
    format: 'On Request · Tailored to Team',
  },
  {
    id: 'inventor-fusion',
    title: 'Autodesk Inventor & Fusion',
    category: 'Product Design & Manufacturing',
    description:
      '3D mechanical modelling, assembly workflows, and fabrication documentation for manufacturing and industrial teams.',
    icon: pdmcInventorIcon,
    iconWidth: 28,
    iconHeight: 28,
    format: 'On Request · Tailored to Team',
  },
  {
    id: 'navisworks-bim',
    title: 'Navisworks & BIM Coordination',
    category: 'Model Review & Clash Detection',
    description:
      'Multi-discipline model aggregation, design review, and project coordination workflows across AEC teams.',
    icon: aecNavisworksIcon,
    iconWidth: 28,
    iconHeight: 28,
    format: 'On Request · Tailored to Team',
  },
  {
    id: 'autodesk-forma',
    title: 'Autodesk Forma',
    category: 'Early-Stage Planning & Analysis',
    description:
      'Concept site planning and environmental analysis workflows for architects and project planners.',
    icon: aecFormaIcon,
    iconWidth: 28,
    iconHeight: 28,
    format: 'On Request · Tailored to Team',
  },
];

export const TRAINING_BENEFITS: TrainingBenefitItem[] = [
  {
    id: 'workflow-focused',
    title: 'Focused on Active Projects & Files',
    description:
      'Sessions are structured around your organisation’s real project standards, templates, and active design files rather than generic exercises.',
  },
  {
    id: 'faster-adoption',
    title: 'Faster Team Productivity',
    description:
      'New and transitioning users become productive quickly after software deployment, reducing project bottlenecks and rework.',
  },
  {
    id: 'local-continuity',
    title: 'Backed by Local Kampala Support',
    description:
      'Training connects directly with Aspirel’s local installation, licensing, and technical support desk in Kampala.',
  },
];

export const TRAINING_PROCESS_STEPS: TrainingProcessStep[] = [
  {
    step: '01',
    title: 'Submit a training enquiry',
    description:
      'Share the software titles, team size, and organisational goals through our quotation and enquiry desk.',
  },
  {
    step: '02',
    title: 'Discuss training requirements',
    description:
      'Review your team’s current skill levels, project standards, and practical workflow priorities with our team.',
  },
  {
    step: '03',
    title: 'Confirm the appropriate training plan',
    description:
      'Agree on the tailored syllabus focus, delivery format, and scheduling that fits your project timeline.',
  },
  {
    step: '04',
    title: 'Proceed with training',
    description:
      'Deliver practical, application-focused sessions with ongoing technical support continuity.',
  },
];
