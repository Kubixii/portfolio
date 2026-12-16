import { AvailableLangs } from '../../core/i18n/types';
import { TechStackSchema } from './stack.types';

export const techStack: TechStackSchema[] = [
  {
    name: {
      [AvailableLangs.PL]: 'Główne technologie',
      [AvailableLangs.EN]: 'Core Technologies',
    },
    technologies: ['Angular', 'TypeScript', 'JavaScript'],
  },
  {
    name: {
      [AvailableLangs.PL]: 'Ekosystem Angulara',
      [AvailableLangs.EN]: 'Angular Ecosystem',
    },
    technologies: [
      'RxJS',
      'Signals',
      'Reactive Forms',
      'Angular Router',
      'Standalone Components',
      'Template Control Flow',
      'Lazy Loading',
    ],
  },
  {
    name: {
      [AvailableLangs.PL]: 'Frontend',
      [AvailableLangs.EN]: 'Frontend',
    },
    technologies: ['HTML', 'CSS', 'SCSS'],
  },
  {
    name: {
      [AvailableLangs.PL]: 'Narzędzia i workflow',
      [AvailableLangs.EN]: 'Tools & Workflow',
    },
    technologies: ['Git', 'GitLab', 'Docker'],
  },
  {
    name: {
      [AvailableLangs.PL]: 'Projekty własne',
      [AvailableLangs.EN]: 'Personal Projects',
    },
    technologies: ['Node.js', 'PHP'],
  },
];
