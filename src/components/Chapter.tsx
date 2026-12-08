import type { ReactNode } from 'react';

interface ChapterProps {
  id: string;
  /** Short Japanese label for the margin. Decorative, hidden from screen readers. */
  mark: string;
  title: string;
  intro?: ReactNode;
  children: ReactNode;
}

export default function Chapter({ id, mark, title, intro, children }: ChapterProps) {
  return (
    <section id={id} className='chapter' aria-labelledby={`${id}-title`}>
      <div className='chapter__mark' aria-hidden='true'>
        <span lang='ja'>{mark}</span>
      </div>
      <div className='chapter__body'>
        <h2 id={`${id}-title`} className='chapter__title'>
          {title}
        </h2>
        {intro && <p className='chapter__intro'>{intro}</p>}
        {children}
      </div>
    </section>
  );
}
