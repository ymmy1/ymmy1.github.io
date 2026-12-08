import type { Project } from '../types';
import { projectTags } from './API/projectsApi';
import '../styles/scss/projects.scss';

interface ProjectBoxProps {
  project: Project;
  onOpen: (p: Project) => void;
}

export default function ProjectBox({ project, onOpen }: ProjectBoxProps) {
  const { name, desc, img, labelClass } = project;

  return (
    <button type='button' className='project-tile' onClick={() => onOpen(project)}>
      <span className='project-tile__figure'>
        <img className='project-tile__img' src={img} alt='' loading='lazy' />
      </span>
      <span className='project-tile__name'>
        {name}
        {labelClass && (
          <span className='project-tile__tag'>{projectTags[labelClass]}</span>
        )}
      </span>
      <span className='project-tile__stack'>{desc}</span>
    </button>
  );
}
