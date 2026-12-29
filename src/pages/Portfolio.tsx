import { useRef } from 'react';
import { fetchPricing, fetchProjects } from '@/api/client';
import { fallbackProjects, fallbackRateCard } from '@/components/horizon/data';
import { Header, Footer } from '@/components/orbit/Navigation';
import { Content } from '@/components/orbit/Content';
import { useCatalog } from '@/components/orbit/useCatalog';
import { useOrbit } from '@/components/orbit/useOrbit';
import '@/components/orbit/orbit.css';

async function publishedProjects(signal: AbortSignal) {
  const projects = await fetchProjects(signal);
  return projects.filter((p) => p.status === 'published');
}

export default function Portfolio() {
  const root = useRef<HTMLDivElement>(null);
  const projects = useCatalog(publishedProjects, fallbackProjects, []);
  const pricing = useCatalog(fetchPricing, fallbackRateCard, fallbackRateCard);
  useOrbit(root, projects.state === 'loading');
  return (
    <div className="orbit" ref={root}>
      <Header />
      <Content projects={projects} pricing={pricing} />
      <Footer />
    </div>
  );
}
