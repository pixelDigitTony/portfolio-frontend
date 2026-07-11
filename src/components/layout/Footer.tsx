import { resume } from '@/data/resume';

export default function Footer() {
  return (
    <footer className="border-t border-orbit-line bg-deep-space/70 py-7">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 text-sm text-nebula-mist md:flex-row md:px-8">
        <p>&copy; {new Date().getFullYear()} {resume.name}</p>
        <p className="font-mono text-xs">React · Express · PostgreSQL · Supabase</p>
      </div>
    </footer>
  );
}
