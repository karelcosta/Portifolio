'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { assetUrl, projects, type Project, type ProjectMedia } from '@/lib/projects';

function Media({ item, title, onOpen }: { item: ProjectMedia & { poster?: string }; title: string; onOpen: (item: ProjectMedia) => void }) {
  return (
    <figure>
      {item.type === 'video' ? (
        <video controls playsInline poster={item.poster ? assetUrl(item.poster) : undefined} preload="none" aria-label={`${title} — ${item.label}`}>
          <source src={assetUrl(item.src)} type={item.src.endsWith('.webm') ? 'video/webm' : 'video/mp4'} />
          Seu navegador não suporta este vídeo. <a href={assetUrl(item.src)}>Baixar vídeo</a>
        </video>
      ) : (
        <button type="button" className="gallery-open" onClick={() => onOpen(item)} aria-label={`Ampliar ${item.label}`}>
          <span className="gallery-image">
            <Image src={assetUrl(item.src)} alt={`${title} — ${item.label}`} fill sizes="(max-width: 760px) 85vw, 480px" style={{ objectFit: 'contain' }} />
          </span>
        </button>
      )}
    </figure>
  );
}

function ImageLightbox({ item, title, onClose }: { item: ProjectMedia; title: string; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog ref={dialogRef} className="image-lightbox" aria-label={`${title} — ${item.label}`}
      onClose={(event) => {
        event.stopPropagation();
        if (!dialogRef.current?.open) onClose();
      }}
      onClick={(event) => {
        event.stopPropagation();
        // Fecha ao clicar em qualquer lugar fora da imagem.
        if (!(event.target instanceof HTMLImageElement)) dialogRef.current?.close();
      }}>
      <button className="image-lightbox-close" type="button" autoFocus onClick={() => dialogRef.current?.close()} aria-label="Fechar imagem">×</button>
      <Image src={assetUrl(item.src)} alt={`${title} — ${item.label}`} width={1920} height={1080} sizes="100vw" />
    </dialog>
  );
}

function ProjectDialog({ project, onClose }: { project: Project; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [openImage, setOpenImage] = useState<ProjectMedia | null>(null);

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
        <button className="project-dialog-close" type="button" autoFocus onClick={() => dialogRef.current?.close()} aria-label="Fechar detalhes do projeto">×</button>
        <aside className="project-summary">
          <Image src={assetUrl(project.cover)} alt="" fill sizes="(max-width: 760px) 96vw, 35vw" style={{ objectFit: 'cover' }} />
          <div className="project-summary-copy">
            <div className="project-badges">
              <span>{project.engine}</span>
              <span>{project.platform === 'both' ? 'PC / Mobile' : project.platform === 'mobile' ? 'Mobile' : 'PC'}</span>
              <span>{project.dimension}</span>
            </div>
            <h2 id="project-dialog-title">{project.title}</h2>
            <p className="project-genre">{project.category}</p>
            <p className="project-synopsis">{project.description}</p>
          </div>
        </aside>
        <div className="project-content-scroll" tabIndex={0} role="region" aria-label={'Detalhes de ' + project.title}>
          <div className="project-content-heading">EXPLORE O PROJETO</div>
          <div className="project-content-cards">
            <section className="project-featured" aria-label="Mídia em destaque"><Media item={project.featured} title={project.title} onOpen={setOpenImage} /></section>
            <section className="project-about" aria-labelledby="project-about-title">
              <h3 id="project-about-title">Sobre o jogo</h3><p>{project.about}</p>
            </section>
            {project.videos && project.videos.length > 0 && (
              <section aria-labelledby="project-videos-title">
                <h3 id="project-videos-title" className="project-gallery-heading">Vídeos</h3>
                <div className="project-video-grid">
                  {project.videos.map((video) => (
                    <figure key={video.src} className="project-video-card">
                      <video controls playsInline poster={video.poster ? assetUrl(video.poster) : undefined} preload={video.poster ? 'none' : 'metadata'} aria-label={`${project.title} — ${video.title}`}>
                        <source src={assetUrl(video.src)} type={video.src.endsWith('.webm') ? 'video/webm' : 'video/mp4'} />
                        Seu navegador não suporta este vídeo. <a href={assetUrl(video.src)}>Baixar vídeo</a>
                      </video>
                      <figcaption><strong>{video.title}</strong><span>{video.description}</span></figcaption>
                    </figure>
                  ))}
                </div>
              </section>
            )}
            <section aria-labelledby="project-gallery-title">
              <h3 id="project-gallery-title" className="project-gallery-heading">Galeria</h3>
              <div className="project-image-grid">
                {project.media.filter((item) => item.type === 'image' && item.src !== project.featured.src).map((item) => <Media key={item.src} item={item} title={project.title} onOpen={setOpenImage} />)}
              </div>
            </section>
            {(project.links?.download || project.links?.github) && (
              <footer className="project-links">
                <h3>Explore mais</h3>
                <div>
                  {project.links.download && <a href={project.links.download} target="_blank" rel="noopener noreferrer">Jogar / baixar o jogo</a>}
                  {project.links.github && <a href={project.links.github} target="_blank" rel="noopener noreferrer">Ver no GitHub</a>}
                </div>
              </footer>
            )}
          </div>
        </div>
      </div>
      {openImage && <ImageLightbox item={openImage} title={project.title} onClose={() => setOpenImage(null)} />}
    </dialog>
  );
}

const filters = [
  { id: 'all', label: 'Todos' },
  { id: '2D', label: '2D' },
  { id: '3D', label: '3D' },
] as const;

type FilterId = (typeof filters)[number]['id'];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [filter, setFilter] = useState<FilterId>('all');
  const matchesFilter = (project: Project, id: FilterId) => id === 'all' || project.dimension === id;
  const visibleProjects = projects.filter((project) => matchesFilter(project, filter));

  return (
    <>
      <div className="project-filters" role="group" aria-label="Filtrar projetos">
        {filters.map(({ id, label }) => (
          <button key={id} type="button" aria-pressed={filter === id} onClick={() => setFilter(id)}>
            {label}
            <span>{projects.filter((project) => matchesFilter(project, id)).length}</span>
          </button>
        ))}
      </div>
      <div className="projects">
        {visibleProjects.map((project) => (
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
