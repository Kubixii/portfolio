import { AboutMeTabIcon, AboutMeTabs } from './about-me.types';

import { AvailableLangs } from '../../core/i18n/types';
import { IMAGES } from '../../core/constants/images';
import { JobExperienceSchema } from './job-experience/job-experience.types';

export const aboutMeIcons: AboutMeTabIcon = {
  [AboutMeTabs.SUMMARY]: IMAGES.PERSON,
  [AboutMeTabs.JOB_EXPERIENCE]: IMAGES.BRIEFCASE,
};

export const jobExperience: JobExperienceSchema[] = [
  {
    company: 'Comarch',
    startAt: new Date('2023-03-01').toISOString(),
    endAt: new Date('2026-12-31').toISOString(),
    location: 'Kraków',
    summary: {
      [AvailableLangs.PL]: `Rozwój i utrzymanie trzech aplikacji webowych opartych na Angularze: rozbudowanego systemu ERP, serwisu obsługi klienta dla usług publicznych oraz aplikacji do zarządzania kartami SIM wykorzystywanej przez kilka przedsiębiorstw.
Zakres mojej pracy obejmował implementację nowych funkcjonalności i interfejsów użytkownika, rozwój współdzielonych komponentów UI, refaktoryzację istniejącego kodu oraz rozwijanie struktury aplikacji. Pracowałem zarówno nad rozbudową istniejących rozwiązań, jak i współtworzeniem nowych modułów systemu ERP oraz przygotowaniem aplikacji do wdrożenia.
Wykorzystywałem Angular i TypeScript, pracując m.in. z RxJS, Reactive Forms, Angular Router oraz nowszymi mechanizmami frameworka, takimi jak Signals, Standalone Components i Template Control Flow.`,
      [AvailableLangs.EN]: `Development and maintenance of three Angular-based web applications: an extensive ERP system, a customer service portal for public services, and a SIM card management application used across multiple enterprises.
My scope of work included implementing new features and user interfaces, developing shared UI components, refactoring existing code, and evolving application architecture. I worked on both extending existing solutions and co-building new ERP modules as well as preparing an application for release.
I used Angular and TypeScript, working with RxJS, Reactive Forms, and Angular Router alongside newer framework features such as Signals, Standalone Components, and Template Control Flow.`,
    },
    description: {
      [AvailableLangs.PL]: `### System ERP

- Współtworzenie i rozwój trzech modułów systemu ERP, obejmujące implementację znacznej części ich interfejsów użytkownika oraz logiki działania.
- Implementacja ekranów aplikacji na podstawie makiet oraz odwzorowywanie projektów UI w działających widokach Angular.
- Rozwój wewnętrznej biblioteki komponentów UI, tworzenie nowych komponentów wielokrotnego użytku oraz dostosowywanie istniejących rozwiązań.
- Implementacja formularzy z wykorzystaniem Angular Reactive Forms oraz obsługa logiki asynchronicznej z wykorzystaniem RxJS i serwisów Angulara.
- Rozwój nawigacji i struktury aplikacji z wykorzystaniem Angular Router oraz Lazy Loading.
- Wykorzystanie Angular Signals i Standalone Components w ramach rozwoju aplikacji.

### Serwis obsługi klienta

- Udział w reaktywacji istniejącego projektu, refaktoryzacji aplikacji oraz przygotowaniu jej do wdrożenia.
- Refaktoryzacja istniejącego kodu frontendowego i porządkowanie struktury aplikacji.
- Tworzenie oraz rozwój współdzielonych komponentów UI w celu ograniczenia powielania kodu.
- Wydzielanie wspólnych elementów interfejsu oraz rozwój serwisów, pipe'ów i interceptorów HTTP.
- Wykorzystanie Angular Signals i Template Control Flow przy implementacji logiki interfejsu użytkownika.

### Aplikacja do zarządzania kartami SIM

- Rozwój interfejsu użytkownika rozbudowanej aplikacji webowej wykorzystywanej przez kilka przedsiębiorstw.
- Implementacja zmian i nowych funkcjonalności w oparciu o istniejący kod aplikacji.
- Rozwój istniejących widoków i dostosowywanie interfejsu do kolejnych wymagań funkcjonalnych.`,
      [AvailableLangs.EN]: `### ERP System

- Co-developing and extending three ERP system modules, including implementing a major part of their user interfaces and business logic.
- Implementing application screens from mockups and translating UI designs into working Angular views.
- Developing an internal UI component library, creating new reusable components, and adapting existing ones.
- Implementing forms with Angular Reactive Forms and handling asynchronous logic using RxJS and Angular services.
- Evolving navigation and application structure using Angular Router and Lazy Loading.
- Using Angular Signals and Standalone Components as part of application development.

### Customer Service Portal

- Participating in reviving an existing project, refactoring the application, and preparing it for release.
- Refactoring existing frontend code and organizing application structure.
- Creating and developing shared UI components to reduce code duplication.
- Extracting common UI elements and developing services, pipes, and HTTP interceptors.
- Using Angular Signals and Template Control Flow when implementing UI logic.

### SIM Card Management Application

- Developing the user interface of a large-scale web application used by several enterprises.
- Implementing changes and new features on top of an existing codebase.
- Evolving existing views and adapting the UI to new functional requirements.`,
    },
  },
];
