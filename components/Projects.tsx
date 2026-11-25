'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { assetUrl, projects, getProjectSections, type Project, type ProjectMedia } from '@/lib/projects';

function Media({ item, title }: { item: ProjectMedia; title: string }) {
  return (
    <figure>
      {item.type === 'video' ? (
        <video controls playsInline preload="none" aria-label={`${title} — ${item.label}`}>
          <source src={assetUrl(item.src)} type={item.src.endsWith('.webm') ? 'video/webm' : 'video/mp4'} />
          Seu navegador não suporta este vídeo. <a href={assetUrl(item.src)}>Baixar vídeo</a>
        </video>
      ) : (
        <a href={assetUrl(item.src)} target="_blank" rel="noreferrer" aria-label={`Ampliar ${item.label}`}>
          <div className="gallery-image">
            <Image src={assetUrl(item.src)} alt={`${title} — ${item.label}`} fill sizes="(max-width: 760px) 85vw, 480px" style={{ objectFit: 'contain' }} />
          </div>
        </a>
      )}
    </figure>
  );
}

function ProjectDialog({ project, onClose }: { project: Project; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current!;
    const trigger = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
      trigger?.focus({ preventScroll: true });
    };
  }, []);

  return (
    <dialog ref={dialogRef} className="project-dialog" aria-labelledby="project-dialog-title"
      onClose={() => {
        // Strict Mode reopens the dialog after effect cleanup; ignore its queued close event.
        if (!dialogRef.current?.open) onClose();
      }}
      onClick={(event) => { if (event.target === event.currentTarget) dialogRef.current?.close(); }}>
      <div className="project-dialog-shell">
        <header className="project-dialog-bar">
          <span>{project.platform === 'mobile' ? 'JOGO MOBILE' : 'JOGO PARA PC'}</span>
          <button type="button" autoFocus onClick={() => dialogRef.current?.close()} aria-label="Fechar detalhes do projeto">Fechar <span aria-hidden="true">×</span></button>
        </header>
        <section className={`project-intro project-intro--${project.platform}`}>
          <div className={project.platform === 'mobile' ? 'project-phone' : 'project-desktop-image'}>
            <Image src={assetUrl(project.cover)} alt={`Capa de ${project.title}`} fill sizes="(max-width: 760px) 90vw, 1100px" style={{ objectFit: 'contain' }} />
          </div>
          <div className="project-intro-copy">
            <p className="eyebrow">{project.category} / {project.platform === 'mobile' ? 'MOBILE' : 'PC'}</p>
            <h2 id="project-dialog-title">{project.title}</h2>
            <p className="project-synopsis">{project.description}</p>
            <p className="project-scroll-hint">Role para explorar o projeto</p>
          </div>
        </section>
        <div className="project-details">
          {getProjectSections(project).map((section, index) => (
            <section className={`project-detail${index % 2 ? ' project-detail--reverse' : ''}`} key={section.title}>
              <div className="project-detail-media project-media">
                {section.media.map((item) => <Media key={item.src} item={item} title={project.title} />)}
              </div>
              <div className="project-detail-copy">
                <h3>{section.title}</h3>
                <p>{section.description}</p>
              </div>
            </section>
          ))}
        </div>
      </div>
    </dialog>
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  return (
    <>
      <div className="projects">
        {projects.map((project) => (
          <article key={project.id}>
            <button type="button" className="project-card" aria-haspopup="dialog" aria-label={`Explorar ${project.title}`} onClick={() => setSelectedProject(project)}>
              <Image src={assetUrl(project.cover)} alt="" fill sizes="(max-width: 760px) 88vw, 42vw" style={{ objectFit: 'cover' }} />
              <span className="project-card-content">
                <span className="project-card-title">{project.title}</span>
                <span className="project-card-reveal">
                  <span className="project-card-description">{project.description}</span>
                  <span className="project-card-meta"><span>{project.engine}</span><span>{project.dimension}</span></span>
                </span>
              </span>
            </button>
          </article>
        ))}
      </div>
      {selectedProject && <ProjectDialog project={selectedProject} onClose={() => setSelectedProject(null)} />}
    </>
  );
}
