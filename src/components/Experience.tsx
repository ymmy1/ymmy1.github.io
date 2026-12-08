import { useRef, type ReactNode } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import Chapter from './Chapter';
import '../styles/scss/experience.scss';

interface Role {
  when: string;
  title: string;
  org: string;
  place: string;
  summary: ReactNode;
  points?: ReactNode[];
  stack: string[];
}

// Taken from the résumé. Startup names are left out on purpose.
const roles: Role[] = [
  {
    when: '2024–present',
    title: 'Founder & software engineer',
    org: 'Independent',
    place: 'Seattle, WA',
    summary: (
      <>
        Three products launched and run solo. Sole engineer across
        architecture, front end, back end, payments, auth, email deliverability
        and operations. Product names available on request.
      </>
    ),
    points: [
      <>
        Payments end to end on Square, and now Stripe: real-time processing,
        dynamic state tax and fee calculation, client-side card validation, and
        payment and email-receipt webhooks.
      </>,
      <>
        A subscription and content-delivery pipeline on Cloudflare Workers, D1,
        R2 and Amazon SES, behind a React and TypeScript front end.
      </>,
    ],
    stack: ['React', 'TypeScript', 'Vite', 'Firebase', 'Cloudflare Workers', 'D1', 'R2', 'Amazon SES', 'Square', 'Stripe'],
  },
  {
    when: '2021–2023',
    title: 'Software engineer, front end',
    org: 'Itential',
    place: 'Atlanta, GA (remote)',
    summary: (
      <>
        Led front-end development on two enterprise microservice applications
        while the company grew toward $25M in peak revenue.
      </>
    ),
    points: [
      <>
        Page loads <strong>45% faster</strong> and bug reports down{' '}
        <strong>75%</strong> for the network engineers using them.
      </>,
      <>
        Co-built a Swagger diff tool that cut manual interface fixes by{' '}
        <strong>40%</strong> and integration errors by <strong>60%</strong>.
      </>,
      <>
        Upgraded the product from React <strong>15 to 17</strong> without
        breaking a feature, working opposite day and night shifts with an
        intern so the work ran around the clock.
      </>,
    ],
    stack: ['React', 'TypeScript', 'JavaScript', 'Emotion', 'SCSS', 'React Charts'],
  },
  {
    when: 'Apr–Jul 2021',
    title: 'Front end developer, contract',
    org: 'MPA',
    place: 'Washington, D.C. (remote)',
    summary: (
      <>
        Designed and deployed a Next.js microservice for MPA&apos;s
        mentor-to-student platform, reporting directly to the CTO.
      </>
    ),
    stack: ['Next.js', 'Tailwind CSS'],
  },
  {
    when: '2018–2021',
    title: 'Front end developer, contract',
    org: 'Evergreen Athletics',
    place: 'Woodinville, WA',
    summary: (
      <>
        Built, hosted and ran the gym&apos;s website, which grew new-customer
        volume by more than <strong>300%</strong>, plus the user and admin
        panels used to maintain it.
      </>
    ),
    stack: ['HTML', 'CSS', 'JavaScript', 'SportsEngine'],
  },
];

export default function Experience() {
  const ref = useRef<HTMLOListElement>(null);
  useScrollReveal(ref);

  return (
    <Chapter id='experience' mark='経歴' title='Experience'>
      <ol className='roles fade-bottom' ref={ref}>
        {roles.map((role) => (
          <li key={`${role.org}-${role.when}`} className='role'>
            <p className='role__when'>{role.when}</p>
            <div>
              <h3 className='role__title'>{role.title}</h3>
              <p className='role__org'>
                {role.org} · {role.place}
              </p>
              <p className='role__summary'>{role.summary}</p>
              {role.points && (
                <ul className='role__points'>
                  {role.points.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>
              )}
              <ul className='role__stack' aria-label='Stack'>
                {role.stack.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Chapter>
  );
}
