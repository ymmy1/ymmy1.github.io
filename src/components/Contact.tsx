import Chapter from './Chapter';
import resume from '../assets/Resumes/Oleg_Nosyrev_Resume.pdf';
import { EMAIL, GITHUB_URL, LINKEDIN_URL } from '../links';
import '../styles/scss/footer.scss';

export default function Contact() {
  return (
    <Chapter id='contact' mark='連絡' title='Contact'>
      <a className='contact__email' href={`mailto:${EMAIL}`}>
        {EMAIL}
      </a>
      <ul className='text-links'>
        <li>
          <a className='text-link' href={LINKEDIN_URL} target='_blank' rel='noreferrer'>
            LinkedIn <span className='arrow' aria-hidden='true'>↗</span>
          </a>
        </li>
        <li>
          <a className='text-link' href={GITHUB_URL} target='_blank' rel='noreferrer'>
            GitHub <span className='arrow' aria-hidden='true'>↗</span>
          </a>
        </li>
        <li>
          <a className='text-link' href={resume} target='_blank' rel='noreferrer'>
            Resume <span className='arrow' aria-hidden='true'>↗</span>
          </a>
        </li>
      </ul>
    </Chapter>
  );
}
