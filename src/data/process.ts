export interface ProcessStage {
  num: string;
  title: string;
  desc: string;
}

export const PROCESS_STAGES: ProcessStage[] = [
  {
    num: '01',
    title: 'Understand',
    desc: 'We start by listening to your brief, business goals and current challenges.',
  },
  {
    num: '02',
    title: 'Research',
    desc: 'We look at your audience, category and competitors to find useful opportunities.',
  },
  {
    num: '03',
    title: 'Plan',
    desc: 'We agree on the message, direction, priorities and measures of success.',
  },
  {
    num: '04',
    title: 'Create',
    desc: 'We develop the identity, content and campaign materials needed to bring the plan to life.',
  },
  {
    num: '05',
    title: 'Launch and improve',
    desc: 'We launch the work, review performance and make improvements based on what we learn.',
  },
];
