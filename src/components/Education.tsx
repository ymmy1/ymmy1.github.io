import { useRef, useState, type CSSProperties } from 'react';
import Modal from '@mui/material/Modal';
import Fade from '@mui/material/Fade';
import CloseIcon from '@mui/icons-material/Close';
import { useScrollReveal } from '../hooks/useScrollReveal';
import Chapter from './Chapter';
import '../styles/scss/education.scss';

import CS50 from '../assets/AVIF/CS50.avif';
import CS50W from '../assets/AVIF/CS50W.avif';
import UWC from '../assets/AVIF/UW_certificate.avif';
import FECert from '../assets/AVIF/Untitled design.avif';
import MPA from '../assets/png&jpg/MPA-Internship-Completion-Certificate-Oleg-1.png';
import cssIcon from '../assets/AVIF/skills/css_new.avif';
import htmlIcon from '../assets/AVIF/skills/html.avif';
import jsIcon from '../assets/AVIF/skills/js.avif';
import reactIcon from '../assets/AVIF/skills/react.avif';

interface Cert {
  img: string;
  alt: string;
  program: string;
  detail: string;
  school: string;
}

const certs: Cert[] = [
  {
    img: CS50,
    alt: 'CS50x certificate',
    program: 'CS50x',
    detail: 'Introduction to Computer Science',
    school: 'Harvard University',
  },
  {
    img: CS50W,
    alt: 'CS50W certificate',
    program: 'CS50W',
    detail: 'Web Programming with Python and JavaScript',
    school: 'Harvard University',
  },
  {
    img: UWC,
    alt: 'University of Washington certificate',
    program: 'Front-End Web Development',
    detail: 'HTML, CSS and JavaScript',
    school: 'University of Washington',
  },
  {
    img: FECert,
    alt: 'FrontendExpert certificate',
    program: 'FrontendExpert',
    detail: 'Frontend certification',
    school: 'AlgoExpert',
  },
];

// LinkedIn skill assessments, taken in 2023 (LinkedIn retired them in 2024).
const assessments = [
  { name: 'CSS', top: 5, pool: '2M', icon: cssIcon },
  { name: 'HTML', top: 15, pool: '3.8M', icon: htmlIcon },
  { name: 'JavaScript', top: 15, pool: '2.5M', icon: jsIcon },
  { name: 'React', top: 20, pool: '2M', icon: reactIcon },
];

export default function Education() {
  const ref = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState<Cert | null>(null);
  // Keep the last certificate on screen while the modal fades out.
  const [shown, setShown] = useState<Cert | null>(null);
  if (selected && selected !== shown) setShown(selected);
  const assessRef = useRef<HTMLDivElement>(null);
  useScrollReveal(ref);
  useScrollReveal(assessRef, 120);

  return (
    <Chapter id='education' mark='学歴' title='Education'>
      <div className='fade-bottom' ref={ref}>
        <div className='edu-grid'>
          {certs.map((cert) => (
            <button
              key={cert.program}
              type='button'
              className='edu-card'
              onClick={() => setSelected(cert)}
              aria-label={`View ${cert.alt}`}
            >
              <span className='edu-card__frame'>
                <img className='edu-card__img' src={cert.img} alt='' loading='lazy' />
              </span>
              <span>
                <span className='edu-card__program'>{cert.program}</span>
                <span className='edu-card__detail'>{cert.detail}</span>
                <span className='edu-card__school'>{cert.school}</span>
              </span>
            </button>
          ))}
        </div>

      </div>

      <div className='assess fade-bottom' ref={assessRef}>
        <h3 className='assess__heading'>
          LinkedIn skill assessments <span className='assess__year'>2023</span>
        </h3>
        <ul className='assess__list'>
          {assessments.map(({ name, top, pool, icon }, i) => (
            <li
              key={name}
              className='assess__item'
              style={{ '--beat': `${100 - top}%`, '--i': i } as CSSProperties}
            >
              <span className='assess__name'>
                <img className='assess__icon' src={icon} alt='' loading='lazy' />
                {name}
              </span>
              <span className='assess__score'>Top {top}%</span>
              <span className='assess__track' aria-hidden='true'>
                <span className='assess__fill' />
                <span className='assess__marker' />
              </span>
              <span className='assess__pool'>of {pool} test takers</span>
            </li>
          ))}
        </ul>
      </div>

      <p className='edu-more'>
        <a className='text-link' href={MPA} target='_blank' rel='noreferrer'>
          MPA certificate <span className='arrow' aria-hidden='true'>↗</span>
        </a>
      </p>

      <Modal open={!!selected} onClose={() => setSelected(null)} closeAfterTransition>
        <Fade in={!!selected} timeout={300}>
          <div className='cert-modal'>
            <button
              className='cert-modal__close'
              onClick={() => setSelected(null)}
              aria-label='Close'
            >
              <CloseIcon />
            </button>
            <img className='cert-modal__img' src={shown?.img} alt={shown?.alt} />
            <a className='cert-modal__download' href={shown?.img} download>
              Download
            </a>
          </div>
        </Fade>
      </Modal>
    </Chapter>
  );
}
