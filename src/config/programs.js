/**
 * Program catalogue used by the Volunteer and Beneficiary forms.
 *
 * The program and project names below are final. The ids are permanent once published:
 * never rename, reuse, or delete an id; only correct a "name" when a label needs fixing.
 * Every program has exactly two projects (project ids use the -a / -b suffix).
 */
export const PROGRAMS = [
  {
    id: 'prog-1',
    image: '/images/metaphysical-shelter-homes.jpg',
    imagePosition: 'center 50%',
    imageAlt: 'Students reading the Quran together in a mosque',
    name: 'Metaphysical Awareness & Shelter Homes Program',
    projects: [
      { id: 'proj-1-a', name: 'Quran & Sunnah Awareness' },
      { id: 'proj-1-b', name: 'Dar-ul-Rehmat' },
    ],
  },
  {
    id: 'prog-2',
    image: '/images/it-skill-institutes-literacy-cropped.jpg',
    imagePosition: 'center 30%',
    imageAlt: 'Best Nation IT Institute classroom with students at computers',
    name: 'IT & Skill Institutes & Literacy Program',
    projects: [
      { id: 'proj-2-a', name: 'IT & Skills' },
      { id: 'proj-2-b', name: 'Literacy Program' },
    ],
  },
  {
    id: 'prog-3',
    image: '/images/parents-teachers-empowerment.jpg',
    imagePosition: '4% 50%',
    imageAlt: 'Trainer addressing parents and teachers in a training session',
    name: 'Parents & Teachers Empowerment & Elimination of Feelings of Depression',
    projects: [
      { id: 'proj-3-a', name: 'Parents' },
      { id: 'proj-3-b', name: 'Teachers Empowerment and Training Program' },
    ],
  },
  {
    id: 'prog-4',
    image: '/images/agriculture-livestock.jpg',
    imagePosition: 'center 40%',
    imageAlt: 'Buffalo being transported for livestock trade',
    name: 'Agricultural & Livestock Promotion Training Program',
    projects: [
      { id: 'proj-4-a', name: 'Agricultural Promotion' },
      { id: 'proj-4-b', name: 'Livestock Promotion' },
    ],
  },
  {
    id: 'prog-5',
    image: '/images/health-awareness-doctors.jpg',
    imagePosition: 'center 30%',
    imageAlt: 'Two doctors reviewing patient information on a tablet',
    name: 'Health Awareness & Doctors Patients Consolidation Program',
    projects: [
      { id: 'proj-5-a', name: 'Health Awareness' },
      { id: 'proj-5-b', name: 'Doctors Empowerment' },
    ],
  },
  {
    id: 'prog-6',
    image: '/images/dialysis-blood-ambulance.jpg',
    imagePosition: 'center 40%',
    imageAlt: 'Ambulance with emergency lights on',
    name: 'Dialysis Centres, Blood Banks & Ambulance Services',
    projects: [
      { id: 'proj-6-a', name: 'Dialysis Centers' },
      { id: 'proj-6-b', name: 'Blood Bank & Ambulance Service' },
    ],
  },
  {
    id: 'prog-7',
    image: '/images/green-clean-water.jpg',
    imagePosition: 'center 50%',
    imageAlt: 'Hands planting a young green plant in soil',
    name: 'Green Clean Environment & Clean Water Program',
    projects: [
      { id: 'proj-7-a', name: 'Green & Clean Pakistan' },
      { id: 'proj-7-b', name: 'Clean Water' },
    ],
  },
  {
    id: 'prog-8',
    image: '/images/sports-cultural.jpg',
    imagePosition: 'center 55%',
    imageAlt: 'Batsman playing a cricket shot on a ground',
    name: 'Sports & Cultural Activities Program',
    projects: [
      { id: 'proj-8-a', name: 'Sports' },
      { id: 'proj-8-b', name: 'Cultural Activities' },
    ],
  },
  {
    id: 'prog-9',
    image: '/images/human-rights-legal.jpg',
    imagePosition: 'center 50%',
    imageAlt: "Judge's gavel and an open law book",
    name: 'Human Rights, Racism & Home Prisoner Relief Program',
    projects: [
      { id: 'proj-9-a', name: 'Rule of Law Empowerment' },
      { id: 'proj-9-b', name: 'Human Rights & Legal Support Program' },
    ],
  },
  {
    id: 'prog-10',
    image: '/images/traders-industrialists.jpg',
    imagePosition: 'center 50%',
    imageAlt: 'Stacked plastic bottles and recyclable materials at a recycling center',
    name: 'Traders & Industrialist Empowerment & Recycling Industry Program',
    projects: [
      { id: 'proj-10-a', name: 'Traders' },
      { id: 'proj-10-b', name: 'Industrialists Empowerment Project' },
    ],
  },
  {
    id: 'prog-11',
    image: '/images/youth-women-sme.jpg',
    imagePosition: 'center 30%',
    imageAlt: 'Two women planning a project together on a whiteboard',
    name: 'Youth & Women Empowerment & SME Program',
    projects: [
      { id: 'proj-11-a', name: 'Youth Empowerment' },
      { id: 'proj-11-b', name: 'Women Empowerment' },
    ],
  },
  {
    id: 'prog-12',
    image: '/images/nikah-falah.jpg',
    imagePosition: 'center 50%',
    imageAlt: "Couple's hands with wedding rings on a bouquet of roses",
    name: 'Nikah Falah Program',
    projects: [
      { id: 'proj-12-a', name: 'Nikah Falah' },
      { id: 'proj-12-b', name: 'SME Program' },
    ],
  },
];

export const programsConfig = PROGRAMS;

export function getPrograms() {
  return PROGRAMS;
}

export function getProjectsForProgram(programId) {
  const program = PROGRAMS.find((item) => item.id === programId);
  return program ? program.projects : [];
}

export function getProgramById(programId) {
  return PROGRAMS.find((item) => item.id === programId) || null;
}

export function getProjectById(programId, projectId) {
  const program = getProgramById(programId);
  if (!program) return null;
  return program.projects.find((item) => item.id === projectId) || null;
}
