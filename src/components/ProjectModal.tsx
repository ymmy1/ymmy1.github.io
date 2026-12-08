import { useState } from 'react';
import Modal from '@mui/material/Modal';
import Fade from '@mui/material/Fade';
import CloseIcon from '@mui/icons-material/Close';
import { projectTags } from './API/projectsApi';
import type { Project } from '../types';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  onClosingStart: () => void;
}

export default function ProjectModal({ project, onClose, onClosingStart }: ProjectModalProps) {
  // The parent keeps `project` set until the fade-out finishes, so the content
  // stays visible while the modal closes.
  const [closing, setClosing] = useState(false);
  const [prevProject, setPrevProject] = useState(project);
  if (project !== prevProject) {
    setPrevProject(project);
    setClosing(false);
  }

  const open = project !== null && !closing;
  const data = project;

  const handleClose = () => {
    onClosingStart();
    setClosing(true);
  };

  return (
    <Modal
      open={open}
      onClose={handleClose}
      aria-labelledby='modal-title'
      closeAfterTransition
    >
      <Fade in={open} onExited={onClose} timeout={350}>
        <div className='modal-box'>
          <button className='modal-box__close' onClick={handleClose} aria-label='Close'>
            <CloseIcon />
          </button>

          <div className='modal-box__head'>
            <h2 id='modal-title' className='modal-box__title'>{data?.name}</h2>
            {data?.labelClass && (
              <span className='modal-box__tag'>{projectTags[data.labelClass]}</span>
            )}
          </div>
          <p className='modal-box__stack'>{data?.desc}</p>

          <div className='modal-box__body'>
            <a
              className='modal-box__img-link'
              href={data?.imgOpen}
              target='_blank'
              rel='noreferrer'
            >
              <img src={data?.img} alt={`${data?.name} on desktop and mobile`} />
            </a>

            <div>
              <p className='modal-box__desc'>{data?.content}</p>

              <ul className='modal-box__links'>
                {data?.links?.map((link) => (
                  <li key={link.name}>
                    <a
                      className='modal-box__link'
                      href={link.url}
                      target='_blank'
                      rel='noreferrer'
                    >
                      {link.icon} {link.name}
                    </a>
                  </li>
                ))}
              </ul>

              <div className='modal-box__bar' aria-hidden='true'>
                {data?.languages?.map((lng) => (
                  <div
                    key={lng.name}
                    className={`modal-box__bar-segment ${lng.name}`}
                    style={{ width: lng.width }}
                  />
                ))}
              </div>
              <ul className='modal-box__lang-list'>
                {data?.languages?.map((lng) => (
                  <li key={lng.name} className='modal-box__lang-item'>
                    {lng.summary}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Fade>
    </Modal>
  );
}
