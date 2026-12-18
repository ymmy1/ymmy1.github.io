import { useRef } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import Chapter from './Chapter';
import resume from '../assets/Resumes/Oleg_Nosyrev_Resume.pdf';
import { EMAIL, LINKEDIN_URL } from '../links';
import '../styles/scss/about.scss';

const record = [
  { year: '2014', event: 'World Championships, Daytona Beach, USA', place: '11th' },
  { year: '2013', event: 'World Championships, Sofia, Bulgaria', place: '10th' },
  { year: '2012', event: 'European Championships, St Petersburg, Russia', place: '5th' },
];

export default function AboutSection() {
  const ref = useRef<HTMLDivElement>(null);
  useScrollReveal(ref);

  const years = new Date().getFullYear() - 2020;

  return (
    <Chapter id='about' mark='自己紹介' title='About'>
      <div className='about fade-bottom' ref={ref}>
        <dl className='about-facts'>
          <div>
            <dt>Years of experience</dt>
            <dd>{years}+</dd>
          </div>
          <div>
            <dt>Startups launched</dt>
            <dd>3</dd>
          </div>
          <div>
            <dt>World Championship appearances</dt>
            <dd>5</dd>
          </div>
          <div>
            <dt>Certified in the U.S., U.K. and Lithuania</dt>
            <dd>Judge</dd>
          </div>
        </dl>

        <div className='about-cols'>
          <div className='about-col'>
            <h3 className='about-col__label'>Engineer</h3>
            <p>
              I&apos;m a frontend-leaning full-stack engineer in Seattle. I ship{' '}
              <strong>React</strong>, <strong>Next.js</strong> and{' '}
              <strong>TypeScript</strong> apps end to end: the interface, plus
              the APIs, payments, auth and cloud infrastructure behind it.
            </p>
            <p>
              I spent two years building enterprise apps at Itential. Since
              2024 I&apos;ve been building and running my own products, solo.
            </p>
          </div>

          <div className='about-col'>
            <h3 className='about-col__label'>Athlete</h3>
            <p>
              I was on Lithuania&apos;s national trampoline team from 2004 to
              2015 and competed at five World Championships. Today I&apos;m a
              certified judge in the <strong>U.S.</strong>,{' '}
              <strong>U.K.</strong> and <strong>Lithuania</strong>, and I still
              coach now and then.
            </p>
            <ul className='record' aria-label='Competition record'>
              {record.map(({ year, event, place }) => (
                <li key={year} className='record__row'>
                  <span className='record__year'>{year}</span>
                  <span className='record__event'>{event}</span>
                  <span className='record__place'>{place}</span>
                </li>
              ))}
            </ul>
            <p className='record-note'>
              11× Lithuanian national age-group champion.
            </p>
          </div>
        </div>

        <ul className='text-links'>
          <li>
            <a className='text-link' href={resume} target='_blank' rel='noreferrer'>
              Resume <span className='arrow' aria-hidden='true'>↗</span>
            </a>
          </li>
          <li>
            <a className='text-link' href={LINKEDIN_URL} target='_blank' rel='noreferrer'>
              LinkedIn <span className='arrow' aria-hidden='true'>↗</span>
            </a>
          </li>
          <li>
            <a className='text-link' href={`mailto:${EMAIL}`}>
              {EMAIL}
            </a>
          </li>
        </ul>
      </div>
    </Chapter>
  );
}
