import devAccessIcon from '../assets/icons/software-licensing/dev-access.svg';
import sysDbIcon from '../assets/icons/technology/sys-db.svg';
import sysHrIcon from '../assets/icons/technology/sys-hr.svg';
import sysSalesIcon from '../assets/icons/technology/sys-sales.svg';
import type {
  CustomSoftwareValueItem,
  SoftwareSolutionItem,
} from '../types/customSoftware';

export const CUSTOM_SOFTWARE_SOLUTIONS: SoftwareSolutionItem[] = [
  {
    id: 'custom-database-systems',
    title: 'Custom Database Systems',
    category: 'Data & Warehouse Management',
    description:
      'Lean, web-based database platforms engineered around your exact field procurement rules, warehouse tracking, and structured institutional reporting.',
    icon: sysDbIcon,
    iconWidth: 22,
    iconHeight: 22,
  },
  {
    id: 'hr-management-systems',
    title: 'Human Resource Management',
    category: 'Workforce & Approvals',
    description:
      'Tailored HR management systems supporting organisational role hierarchies, staff records, and multi-tier departmental approvals.',
    icon: sysHrIcon,
    iconWidth: 22,
    iconHeight: 22,
  },
  {
    id: 'sales-management-systems',
    title: 'Sales & Operations Management',
    category: 'Commercial Workflows',
    description:
      'Customised sales, quotation, and order-tracking platforms aligned with your commercial processes and regional billing workflows.',
    icon: sysSalesIcon,
    iconWidth: 22,
    iconHeight: 22,
  },
  {
    id: 'access-control-governance',
    title: 'Role-Based Access & Audit Trails',
    category: 'Security & Governance',
    description:
      'Granular user permissions, multi-tier authorisations, and clear audit logs across local hosting or cloud deployments.',
    icon: devAccessIcon,
    iconWidth: 16,
    iconHeight: 20,
  },
];

export const CUSTOM_SOFTWARE_VALUES: CustomSoftwareValueItem[] = [
  {
    id: 'workflow-fit',
    title: 'Tailored to East African Operations',
    description:
      'Designed around your actual organisational hierarchies, field procurement rules, and reporting needs instead of forcing rigid off-the-shelf templates.',
  },
  {
    id: 'flexible-hosting',
    title: 'Local Hosting or Cloud Ready',
    description:
      'Web-based architecture that supports either local organisational hosting or cloud deployment with granular access controls.',
  },
  {
    id: 'ugandan-accountability',
    title: 'Local Kampala Accountability',
    description:
      'Delivered by Aspirel Uganda Limited (Inc. No. 96353, TIN: 1002634611) with direct Kampala support and staff onboarding.',
  },
];
