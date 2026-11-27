/*
 * Copy for the marketing home page. Names, companies and logos are
 * illustrative placeholders until real ones exist (see PRODUCT.md).
 */

/* -------------------------------------------------------------------------- */
/*                                    Routes                                  */
/* -------------------------------------------------------------------------- */

export const routes = {
  studentSignUp: '/onboarding/student/email',
  companySignUp: '/onboarding/organization/email',
  signIn: '/auth/sign-in',
  discover: '/student/discover',
  contact: 'mailto:hello@fixth.ng',
} as const

/* -------------------------------------------------------------------------- */
/*                                  Navigation                                */
/* -------------------------------------------------------------------------- */

export interface NavLink {
  label: string
  href: string
}

export const navLinks: NavLink[] = [
  { label: 'For talent', href: '#students' },
  { label: 'For employers', href: '#companies' },
  { label: 'How it works', href: '#how' },
  { label: 'FAQ', href: '#faq' },
]

/* -------------------------------------------------------------------------- */
/*                                     Hero                                   */
/* -------------------------------------------------------------------------- */

export const disciplines = [
  'Mechanical',
  'Electrical / Electronic',
  'Civil',
  'Chemical',
  'Computer',
  'Mechatronics',
  'Petroleum',
  'Industrial / Production',
]

export const locations = ['Lagos', 'Abuja', 'Port Harcourt', 'Ibadan', 'Kano', 'Enugu']

export const popularDisciplines = ['Mechanical', 'Electrical', 'Civil', 'Chemical', 'Petroleum']

/** Cycled through the search placeholder while the field is idle. */
export const searchExamples = [
  'Mechanical SIWES in Abuja',
  'Civil site intern in Port Harcourt',
  'Electrical trainee in Lagos',
  'Petroleum intern in Warri',
  'Chemical process intern in Kano',
]

export const heroPoints = [
  'Built for engineering disciplines',
  'Verified engineering employers',
  'One profile, every application',
  'Live status updates',
]

/* -------------------------------------------------------------------------- */
/*                                  Trust band                                */
/* -------------------------------------------------------------------------- */

export interface TrustLogo {
  name: string
  /** Lighter second half of the wordmark. */
  suffix?: string
  /** Brand-blue punctuation after the name. */
  mark?: string
  italic?: boolean
}

export const trustLogos: TrustLogo[] = [
  { name: 'Waterway', mark: '·' },
  { name: "Dephanny's", suffix: ' Venture' },
  { name: 'Origin', suffix: ' Civil' },
  { name: 'northgate', italic: true },
  { name: 'LAGOON', mark: '.' },
  { name: '◆ Meridian' },
  { name: 'Beacon/Co' },
]

/* -------------------------------------------------------------------------- */
/*                                 How it works                               */
/* -------------------------------------------------------------------------- */

export const howSteps = [
  {
    title: 'Discover',
    description: 'Employers publish verified roles; talent finds relevant SIWES, industrial training and industry opportunities.',
  },
  {
    title: 'Connect',
    description: 'One professional profile powers every application, and every application lands in one employer workspace.',
  },
  {
    title: 'Grow',
    description: 'Employers shortlist and engage suitable candidates while talent gains practical industry experience.',
  },
]

/* -------------------------------------------------------------------------- */
/*                                 For students                               */
/* -------------------------------------------------------------------------- */

export interface StudentMatch {
  student: { name: string; course: string; photo: string }
  company: { name: string; initial?: string }
  role: { title: string; meta: string }
}

export const studentMatches: StudentMatch[] = [
  {
    student: {
      name: 'Tunde Bakare',
      course: 'Civil Engineering · 400L',
      photo:
        'https://images.unsplash.com/photo-1522529599102-193c0d76b5b6?w=128&h=128&fit=crop&crop=faces,center&auto=format&q=80',
    },
    company: { name: "Depahnny's Venture", initial: 'D' },
    role: { title: 'Civil Engineering Intern', meta: 'Lagos, Nigeria · 6-month IT' },
  },
  {
    student: {
      name: 'Chiamaka Obi',
      course: 'Electrical Engineering · 300L',
      photo:
        'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=128&h=128&fit=crop&crop=faces,center&auto=format&q=80',
    },
    company: { name: 'Julius Berger' },
    role: { title: 'Electrical SIWES Trainee', meta: 'Abuja, Nigeria · 4-month IT' },
  },
]

/* -------------------------------------------------------------------------- */
/*                                For companies                               */
/* -------------------------------------------------------------------------- */

export const companySteps = [
  {
    title: 'Create your company profile',
    description: 'Tell engineering talent who you are and complete employer verification.',
  },
  {
    title: 'Publish a role',
    description: 'Set the discipline, level, location and duration. Takes a couple of minutes.',
  },
  {
    title: 'Review relevant applicants',
    description: 'Every application arrives in one workspace, grouped by opportunity.',
  },
  {
    title: 'Shortlist and engage',
    description: 'Compare profiles side by side, shortlist the strongest, and unlock contact details to arrange next steps.',
  },
]

export const companyPerks = ['One workspace for every applicant', 'Relevant by discipline and level', 'Shortlist and engage directly']

/* -------------------------------------------------------------------------- */
/*                                      FAQ                                   */
/* -------------------------------------------------------------------------- */

export const faqs = [
  {
    q: 'Who is FIXTH for?',
    a: 'FIXTH serves both sides of the engineering recruitment market: engineering employers looking to build their talent pipeline, and emerging engineering talent — including students seeking SIWES and industrial training placements — looking for meaningful industry opportunities.',
  },
  {
    q: 'How does FIXTH verify employers?',
    a: 'Every employer submits a valid CAC registration number and completes a company profile. Our team reviews each submission before any listing becomes visible, so talent only sees opportunities from reviewed organisations.',
  },
  {
    q: 'How do employers find talent on FIXTH?',
    a: 'Create a company profile, publish a role with the discipline, level, location and duration you need, then review the applications in one workspace. You can shortlist the strongest candidates and unlock their contact details to arrange interviews and next steps.',
  },
  {
    q: 'What opportunities can engineering talent discover?',
    a: 'SIWES and industrial training placements, internships and early-career engineering roles across disciplines — Mechanical, Electrical, Civil, Chemical, Computer, Mechatronics, Petroleum and more — wherever employers are hiring.',
  },
  {
    q: 'Is FIXTH free for engineering talent?',
    a: 'Yes. Creating a profile, applying to opportunities and tracking your applications is free.',
  },
  {
    q: 'What does it cost employers to get started?',
    a: 'You can create a company profile and publish roles today. For current terms or a walkthrough of the employer workspace, contact us or book a demo and we will take you through it.',
  },
  {
    q: 'How do I know an employer has seen my application?',
    a: 'Your dashboard shows a live status for every application — Submitted, Viewed, Shortlisted, Rejected or Accepted — and you are notified the moment an employer updates it.',
  },
  {
    q: 'How is my data protected?',
    a: 'Passwords are encrypted, documents are stored on secure, access-controlled storage, and only verified employers you apply to can see your profile. You can delete your account and data at any time.',
  },
]

/* -------------------------------------------------------------------------- */
/*                                    Footer                                  */
/* -------------------------------------------------------------------------- */

export const footerColumns: { title: string; links: NavLink[] }[] = [
  {
    title: 'Engineering talent',
    links: [
      { label: 'Create profile', href: routes.studentSignUp },
      { label: 'Browse opportunities', href: routes.discover },
      { label: 'How it works', href: '#how' },
      { label: 'Help & FAQ', href: '#faq' },
    ],
  },
  {
    title: 'Engineering employers',
    links: [
      { label: 'Find engineering talent', href: routes.companySignUp },
      { label: 'For employers', href: '#companies' },
      { label: 'Book a demo', href: `${routes.contact}?subject=Demo` },
      { label: 'Sign in', href: routes.signIn },
    ],
  },
  {
    title: 'Fixth',
    links: [
      // Add About, Privacy, and Terms here once those pages exist.
      { label: 'Contact', href: routes.contact },
    ],
  },
]
