import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';
import ProjectCard from '@/components/projects/ProjectCard';
import {
  checkAdminSession,
  createProject,
  deleteProject,
  fetchAdminProjects,
  loginAdmin,
  logoutAdmin,
  reorderProjects,
  updateProject,
  uploadProjectImage,
} from '@/api/client';
import type { Project, ProjectPayload } from '@/types';

type FormState = Omit<ProjectPayload, 'technologies' | 'impact' | 'architecture'> & {
  technologies: string;
  impact: string;
  architecture: string;
};

const emptyForm: FormState = {
  title: '',
  description: '',
  technologies: '',
  imageUrl: '',
  liveUrl: '',
  githubUrl: '',
  role: '',
  problem: '',
  solution: '',
  impact: '',
  architecture: '',
  confidentiality: 'public',
  status: 'draft',
  category: 'work',
  featured: false,
  order: 0,
};

export default function Admin() {
  const [authenticated, setAuthenticated] = useState(false);
  const [checkingSession, setCheckingSession] = useState(true);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [projects, setProjects] = useState<Project[]>([]);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [previewing, setPreviewing] = useState(false);
  const [draggedId, setDraggedId] = useState<string | null>(null);

  const loadProjects = async () => setProjects(await fetchAdminProjects());

  useEffect(() => {
    checkAdminSession()
      .then(async (valid) => {
        setAuthenticated(valid);
        if (valid) await loadProjects();
      })
      .catch(() => setAuthenticated(false))
      .finally(() => setCheckingSession(false));
  }, []);

  const previewProject = useMemo<Project>(() => ({
    _id: editingId ?? 'preview',
    ...toPayload(form),
  }), [editingId, form]);

  const handleLogin = async (event: FormEvent) => {
    event.preventDefault();
    setError('');
    setLoading(true);
    try {
      await loginAdmin(password);
      setAuthenticated(true);
      setPassword('');
      await loadProjects();
    } catch {
      setError('Unable to sign in. Check your credentials or try again later.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await logoutAdmin().catch(() => undefined);
    setAuthenticated(false);
    setProjects([]);
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError('');
    setLoading(true);
    try {
      const payload = toPayload(form);
      if (editingId) await updateProject(editingId, payload);
      else await createProject(payload);
      await loadProjects();
      resetForm();
    } catch {
      setError('The project could not be saved. Check the fields and your session.');
    } finally {
      setLoading(false);
    }
  };

  const handleImageUpload = async (file?: File) => {
    if (!file) return;
    setError('');
    setUploading(true);
    try {
      const imageUrl = await uploadProjectImage(file);
      setForm((current) => ({ ...current, imageUrl }));
    } catch (uploadError) {
      const message = uploadError instanceof Error ? uploadError.message : '';
      setError(message || 'Image upload is unavailable. You can still provide an image URL.');
    } finally {
      setUploading(false);
    }
  };

  const startEdit = (project: Project) => {
    setEditingId(project._id);
    setForm({
      title: project.title,
      description: project.description,
      technologies: project.technologies.join(', '),
      imageUrl: project.imageUrl ?? '',
      liveUrl: project.liveUrl ?? '',
      githubUrl: project.githubUrl ?? '',
      role: project.role ?? '',
      problem: project.problem ?? '',
      solution: project.solution ?? '',
      impact: project.impact.join('\n'),
      architecture: project.architecture.join('\n'),
      confidentiality: project.confidentiality,
      status: project.status,
      category: project.category,
      featured: project.featured,
      order: project.order,
    });
    setPreviewing(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
    setPreviewing(false);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this project permanently?')) return;
    try {
      await deleteProject(id);
      await loadProjects();
    } catch {
      setError('The project could not be deleted.');
    }
  };

  const moveProject = async (id: string, direction: -1 | 1) => {
    const index = projects.findIndex((project) => project._id === id);
    const nextIndex = index + direction;
    if (index < 0 || nextIndex < 0 || nextIndex >= projects.length) return;
    const next = [...projects];
    [next[index], next[nextIndex]] = [next[nextIndex], next[index]];
    setProjects(next);
    try {
      setProjects(await reorderProjects(next.map((project) => project._id)));
    } catch {
      setError('The new project order could not be saved.');
      await loadProjects();
    }
  };

  const handleDrop = async (targetId: string) => {
    if (!draggedId || draggedId === targetId) return;
    const next = [...projects];
    const from = next.findIndex((project) => project._id === draggedId);
    const to = next.findIndex((project) => project._id === targetId);
    const [moved] = next.splice(from, 1);
    next.splice(to, 0, moved);
    setDraggedId(null);
    setProjects(next);
    try {
      setProjects(await reorderProjects(next.map((project) => project._id)));
    } catch {
      setError('The new project order could not be saved.');
      await loadProjects();
    }
  };

  if (checkingSession) {
    return <div className="flex min-h-screen items-center justify-center bg-void-black text-nebula-mist">Checking session…</div>;
  }

  if (!authenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-void-black px-6">
        <form onSubmit={handleLogin} className="w-full max-w-sm border border-orbit-line bg-deep-space p-7">
          <Icon icon="mdi:shield-key-outline" className="text-3xl text-uv-nebula" aria-hidden="true" />
          <h1 className="mt-4 font-display text-2xl font-bold">Project Administration</h1>
          <p className="mt-2 text-sm text-nebula-mist">Sign in to manage portfolio content.</p>
          <label className="mt-6 block">
            <span className="text-sm text-nebula-mist">Password</span>
            <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} className="admin-input" autoComplete="current-password" required />
          </label>
          {error && <p className="mt-3 text-sm text-solar-flare">{error}</p>}
          <button type="submit" disabled={loading} className="mt-5 w-full rounded-md bg-uv-nebula py-2.5 font-semibold text-void-black disabled:opacity-50">
            {loading ? 'Signing in…' : 'Sign In'}
          </button>
          <Link to="/" className="mt-4 block text-center text-sm text-stellar-cyan">Back to portfolio</Link>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-void-black">
      <header className="border-b border-orbit-line bg-deep-space">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div>
            <p className="font-mono text-xs uppercase text-stellar-cyan">Content operations</p>
            <h1 className="font-display text-xl font-bold">Project Admin</h1>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/" className="text-sm text-stellar-cyan">View portfolio</Link>
            <button type="button" onClick={handleLogout} className="rounded-md border border-orbit-line px-3 py-2 text-sm text-nebula-mist hover:text-solar-flare">Logout</button>
          </div>
        </div>
      </header>

      <main className="mx-auto grid max-w-6xl gap-8 px-6 py-8 lg:grid-cols-2">
        <form onSubmit={handleSubmit} className="min-w-0 border border-orbit-line bg-deep-space p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-lg font-semibold">{editingId ? 'Edit project' : 'New project'}</h2>
            <button type="button" onClick={() => setPreviewing((value) => !value)} className="inline-flex items-center gap-2 rounded-md border border-orbit-line px-3 py-2 text-sm text-stellar-cyan">
              <Icon icon="mdi:eye-outline" /> {previewing ? 'Hide preview' : 'Preview'}
            </button>
          </div>
          {error && <p className="mt-4 border-l-2 border-solar-flare pl-3 text-sm text-solar-flare">{error}</p>}

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <Field label="Title" span><input value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} className="admin-input" required /></Field>
            <Field label="Short description" span><textarea value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} className="admin-input" rows={3} required /></Field>
            <Field label="Your role" span><textarea value={form.role} onChange={(event) => setForm({ ...form, role: event.target.value })} className="admin-input" rows={2} /></Field>
            <Field label="Problem"><textarea value={form.problem} onChange={(event) => setForm({ ...form, problem: event.target.value })} className="admin-input" rows={4} /></Field>
            <Field label="Approach"><textarea value={form.solution} onChange={(event) => setForm({ ...form, solution: event.target.value })} className="admin-input" rows={4} /></Field>
            <Field label="Outcomes (one per line)"><textarea value={form.impact} onChange={(event) => setForm({ ...form, impact: event.target.value })} className="admin-input" rows={4} /></Field>
            <Field label="Architecture (one node per line)"><textarea value={form.architecture} onChange={(event) => setForm({ ...form, architecture: event.target.value })} className="admin-input" rows={4} /></Field>
            <Field label="Technologies (comma-separated)" span><input value={form.technologies} onChange={(event) => setForm({ ...form, technologies: event.target.value })} className="admin-input" /></Field>

            <Field label="Project image URL"><input type="url" value={form.imageUrl} onChange={(event) => setForm({ ...form, imageUrl: event.target.value })} className="admin-input" placeholder="https://…" /></Field>
            <Field label="Upload image">
              <input type="file" accept="image/jpeg,image/png,image/webp,image/avif" onChange={(event) => handleImageUpload(event.target.files?.[0])} className="admin-file" disabled={uploading} />
              {uploading && <span className="mt-1 block text-xs text-stellar-cyan">Uploading…</span>}
            </Field>
            <Field label="Live URL"><input type="url" value={form.liveUrl} onChange={(event) => setForm({ ...form, liveUrl: event.target.value })} className="admin-input" placeholder="https://…" /></Field>
            <Field label="GitHub URL"><input type="url" value={form.githubUrl} onChange={(event) => setForm({ ...form, githubUrl: event.target.value })} className="admin-input" placeholder="https://…" /></Field>

            <Field label="Category"><select value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value as Project['category'], featured: event.target.value === 'personal' ? false : form.featured })} className="admin-input"><option value="work">Work</option><option value="personal">Personal</option></select></Field>
            <Field label="Visibility"><select value={form.status} onChange={(event) => setForm({ ...form, status: event.target.value as Project['status'] })} className="admin-input"><option value="draft">Draft</option><option value="published">Published</option></select></Field>
            <Field label="Confidentiality"><select value={form.confidentiality} onChange={(event) => setForm({ ...form, confidentiality: event.target.value as Project['confidentiality'] })} className="admin-input"><option value="public">Public</option><option value="redacted">Redacted</option><option value="private">Private</option></select></Field>
            {form.confidentiality !== 'public' && <p className="text-sm text-nebula-mist md:col-span-2">Publish only approved, anonymized copy and architecture. Public case studies for private systems omit images, live links, and source links.</p>}
            <Field label="Display order"><input type="number" min="0" value={form.order} onChange={(event) => setForm({ ...form, order: Number(event.target.value) })} className="admin-input" /></Field>
          </div>

          {form.category === 'work' && (
            <label className="mt-5 flex items-center gap-3 text-sm text-nebula-mist">
              <input type="checkbox" checked={form.featured} onChange={(event) => setForm({ ...form, featured: event.target.checked })} className="h-4 w-4 accent-uv-nebula" />
              Present as a featured case study
            </label>
          )}

          <div className="mt-6 flex flex-wrap gap-3">
            <button type="submit" disabled={loading || uploading} className="rounded-md bg-uv-nebula px-5 py-2.5 text-sm font-semibold text-void-black disabled:opacity-50">{loading ? 'Saving…' : editingId ? 'Update project' : 'Create project'}</button>
            {editingId && <button type="button" onClick={resetForm} className="rounded-md border border-orbit-line px-5 py-2.5 text-sm text-nebula-mist">Cancel</button>}
          </div>

          {previewing && <div className="mt-8 border-t border-orbit-line pt-8"><ProjectCard project={previewProject} highlighted /></div>}
        </form>

        <section className="min-w-0">
          <div className="mb-4 flex items-end justify-between">
            <div><p className="font-mono text-xs uppercase text-stellar-cyan">Publishing queue</p><h2 className="mt-1 font-display text-lg font-semibold">Projects ({projects.length})</h2></div>
            <span className="text-xs text-nebula-mist">Drag or use arrows</span>
          </div>
          <div className="space-y-2">
            {projects.map((project, index) => (
              <article key={project._id} draggable onDragStart={() => setDraggedId(project._id)} onDragOver={(event) => event.preventDefault()} onDrop={() => handleDrop(project._id)} className="border border-orbit-line bg-cosmic-slate/40 p-4">
                <div className="flex items-start gap-3">
                  <Icon icon="mdi:drag" className="mt-1 shrink-0 cursor-grab text-nebula-mist" aria-hidden="true" />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-medium text-starlight">{project.title}</h3>
                      <span className={`rounded-sm px-2 py-0.5 font-mono text-[0.65rem] uppercase ${project.status === 'published' ? 'bg-stellar-cyan/10 text-stellar-cyan' : 'bg-solar-flare/10 text-solar-flare'}`}>{project.status}</span>
                    </div>
                    <p className="mt-1 truncate text-sm text-nebula-mist">{project.description}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <button type="button" onClick={() => moveProject(project._id, -1)} disabled={index === 0} className="icon-button h-8 w-8 disabled:opacity-30" aria-label={`Move ${project.title} up`}><Icon icon="mdi:arrow-up" /></button>
                      <button type="button" onClick={() => moveProject(project._id, 1)} disabled={index === projects.length - 1} className="icon-button h-8 w-8 disabled:opacity-30" aria-label={`Move ${project.title} down`}><Icon icon="mdi:arrow-down" /></button>
                      <button type="button" onClick={() => startEdit(project)} className="rounded-md border border-orbit-line px-3 py-1 text-xs text-stellar-cyan">Edit</button>
                      <button type="button" onClick={() => handleDelete(project._id)} className="rounded-md border border-orbit-line px-3 py-1 text-xs text-solar-flare">Delete</button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

function Field({ label, span = false, children }: { label: string; span?: boolean; children: React.ReactNode }) {
  return <label className={span ? 'block md:col-span-2' : 'block'}><span className="text-sm text-nebula-mist">{label}</span>{children}</label>;
}

function toPayload(form: FormState): ProjectPayload {
  const lines = (value: string) => value.split('\n').map((item) => item.trim()).filter(Boolean);
  return {
    ...form,
    title: form.title.trim() || 'Untitled project',
    description: form.description.trim() || 'Project description pending.',
    technologies: form.technologies.split(',').map((item) => item.trim()).filter(Boolean),
    impact: lines(form.impact),
    architecture: lines(form.architecture),
    imageUrl: form.imageUrl || undefined,
    liveUrl: form.liveUrl || undefined,
    githubUrl: form.githubUrl || undefined,
    role: form.role || undefined,
    problem: form.problem || undefined,
    solution: form.solution || undefined,
  };
}
