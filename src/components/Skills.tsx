import { useRef } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import Chapter from './Chapter';
import { skillGroups } from './API/skills';
import '../styles/scss/skills.scss';

export default function Skills() {
  const ref = useRef<HTMLDListElement>(null);
  useScrollReveal(ref);

  return (
    <Chapter id='skills' mark='技術' title='Skills'>
      <dl className='skills fade-bottom' ref={ref}>
        {skillGroups.map(({ label, items }) => (
          <div key={label} className='skills__row'>
            <dt className='skills__label'>{label}</dt>
            <dd>
              <ul className='skills__items'>
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Chapter>
  );
}
