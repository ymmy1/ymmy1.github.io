import Seal from './Seal';
import '../styles/scss/footer.scss';

export default function Footer() {
  return (
    <footer className='footer'>
      <span className='footer__copy'>
        <Seal className='footer__seal' />© {new Date().getFullYear()} Oleg
        Nosyrev · Seattle, WA
      </span>
    </footer>
  );
}
