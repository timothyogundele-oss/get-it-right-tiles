import { useCallback, useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import type { User } from "@supabase/supabase-js";
import { ArrowUpRight, Eye, EyeOff, ImagePlus, LogOut, Pencil, Plus, Trash2, X } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Footer } from "@/components/site/Footer";
import { ImagePlaceholder } from "@/components/site/ImagePlaceholder";
import { Nav } from "@/components/site/Nav";
import { CdkUserAccessManager } from "@/components/site/CdkUserAccessManager";
import {
  canCreateProjectSuperAdminAccount,
  CDK_PROJECT_ADMIN_EMAIL,
  isValidProjectImage,
  PROJECT_IMAGE_BUCKET,
} from "@/lib/projects-admin";
import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";

type Project = Database["public"]["Tables"]["projects"]["Row"];
type ProjectDraft = {
  title: string;
  sector: string;
  location: string;
  summary: string;
  specification: string;
  image_alt: string;
  sort_order: string;
  published: boolean;
};
type Feedback = { kind: "success" | "error"; message: string };
type AccessState = "checking" | "admin" | "denied";
type AccountMode = "sign-in" | "register";

const emptyDraft: ProjectDraft = {
  title: "",
  sector: "Hospitality",
  location: "",
  summary: "",
  specification: "",
  image_alt: "",
  sort_order: "0",
  published: false,
};

export function ProjectsAdmin() {
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [access, setAccess] = useState<AccessState>("checking");
  const [isSuperAdmin, setIsSuperAdmin] = useState(false);
  const [accountMode, setAccountMode] = useState<AccountMode>("sign-in");
  const [email, setEmail] = useState(CDK_PROJECT_ADMIN_EMAIL);
  const [password, setPassword] = useState("");
  const [authBusy, setAuthBusy] = useState(false);
  const [feedback, setFeedback] = useState<Feedback | null>(null);

  useEffect(() => {
    let active = true;
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!active) return;
      setUser(session?.user ?? null);
      setAuthLoading(false);
    });

    void supabase.auth
      .getSession()
      .then(({ data: sessionData }) => {
        if (!active) return;
        setUser(sessionData.session?.user ?? null);
        setAuthLoading(false);
      })
      .catch(() => {
        if (!active) return;
        setAuthLoading(false);
        setFeedback({ kind: "error", message: "Could not check your sign-in. Please refresh and try again." });
      });

    return () => {
      active = false;
      data.subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (!user) {
      setAccess("denied");
      setIsSuperAdmin(false);
      return;
    }

    let active = true;
    setAccess("checking");
    void Promise.all([supabase.rpc("is_cdk_admin"), supabase.rpc("is_cdk_super_admin")]).then(([adminResult, superAdminResult]) => {
      if (!active) return;
      setAccess(!adminResult.error && adminResult.data ? "admin" : "denied");
      setIsSuperAdmin(!superAdminResult.error && superAdminResult.data);
    });

    return () => {
      active = false;
    };
  }, [user?.id]);

  async function handleAccountSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback(null);
    const normalizedEmail = email.trim().toLowerCase();

    if (accountMode === "register" && !canCreateProjectSuperAdminAccount(normalizedEmail)) {
      setFeedback({ kind: "error", message: "Only the designated CDK Super Admin can create this account." });
      return;
    }

    setAuthBusy(true);
    if (accountMode === "register") {
      const { data, error } = await supabase.auth.signUp({
        email: normalizedEmail,
        password,
        options: { emailRedirectTo: `${window.location.origin}/admin/projects` },
      });
      setAuthBusy(false);
      if (error) {
        setFeedback({ kind: "error", message: error.message });
        return;
      }
      setFeedback({
        kind: "success",
        message: data.session
          ? "Super Admin account created. Access is being checked."
          : "Account created. Confirm the email sent to the Super Admin address, then sign in.",
      });
      setAccountMode("sign-in");
      setPassword("");
      return;
    }

    const { error } = await supabase.auth.signInWithPassword({ email: normalizedEmail, password });
    setAuthBusy(false);
    if (error) {
      setFeedback({ kind: "error", message: "Sign-in failed. Check the email and password, then try again." });
      return;
    }
    setPassword("");
    setFeedback({ kind: "success", message: "Signed in. Checking administrator access…" });
  }

  async function handleSignOut() {
    const { error } = await supabase.auth.signOut();
    if (error) setFeedback({ kind: "error", message: "Could not sign out. Please try again." });
    else setFeedback(null);
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Nav />
      <section className="bg-ink pb-14 pt-40 text-ink-foreground">
        <div className="max-frame container-edge flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow !text-ink-foreground/60">CDK · Private workspace</p>
            <h1 className="mt-5 font-display text-[clamp(2.5rem,5vw,4.75rem)] leading-[0.98]">
              Project editor.
            </h1>
            <p className="mt-5 max-w-xl text-[14px] leading-relaxed text-ink-foreground/70">
              Project details stay private until they are published to the portfolio.
            </p>
          </div>
          <Button asChild variant="outline" className="border-ink-foreground/30 bg-transparent text-ink-foreground hover:bg-ink-foreground hover:text-ink">
            <Link to="/projects">
              View portfolio <ArrowUpRight aria-hidden />
            </Link>
          </Button>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="max-frame container-edge">
          {authLoading || (user && access === "checking") ? (
            <p className="text-sm text-muted-foreground" aria-live="polite">Checking administrator access…</p>
          ) : !user ? (
            <div className="max-w-xl border border-border p-6 md:p-10">
              <p className="eyebrow">Administrator access</p>
              <h2 className="mt-4 font-display text-3xl">
                {accountMode === "register" ? "Create the Super Admin account." : "Sign in to manage projects."}
              </h2>
              <div className="mt-7 flex gap-2 border-b border-border pb-3">
                <Button
                  type="button"
                  size="sm"
                  variant={accountMode === "sign-in" ? "default" : "outline"}
                  onClick={() => { setAccountMode("sign-in"); setFeedback(null); }}
                >
                  Sign in
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant={accountMode === "register" ? "default" : "outline"}
                  onClick={() => { setAccountMode("register"); setFeedback(null); }}
                >
                  First-time setup
                </Button>
              </div>
              <form className="mt-6 space-y-5" onSubmit={handleAccountSubmit}>
                <div className="space-y-2">
                  <Label htmlFor="admin-email">Super Admin email</Label>
                  <Input
                    id="admin-email"
                    type="email"
                    autoComplete="email"
                    maxLength={255}
                    required
                    className="text-xs"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="admin-password">Password</Label>
                  <Input
                    id="admin-password"
                    type="password"
                    autoComplete={accountMode === "register" ? "new-password" : "current-password"}
                    minLength={8}
                    maxLength={128}
                    required
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                  />
                </div>
                {accountMode === "register" && (
                  <p className="text-[12px] leading-relaxed text-muted-foreground">
                    Registration is restricted to the designated CDK Super Admin. Email confirmation is required.
                  </p>
                )}
                {feedback && <FeedbackMessage feedback={feedback} />}
                <Button type="submit" disabled={authBusy} className="w-full">
                  {authBusy ? "Please wait…" : accountMode === "register" ? "Create Super Admin account" : "Sign in"}
                </Button>
              </form>
            </div>
          ) : access !== "admin" ? (
            <div className="max-w-xl border border-border p-6 md:p-10">
              <p className="eyebrow">Access restricted</p>
              <h2 className="mt-4 font-display text-3xl">This account cannot edit projects.</h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                Sign in with the designated CDK administrator account to continue.
              </p>
              {feedback && <div className="mt-5"><FeedbackMessage feedback={feedback} /></div>}
              <Button type="button" variant="outline" className="mt-7" onClick={handleSignOut}>
                <LogOut aria-hidden /> Sign out
              </Button>
            </div>
          ) : (
            <ProjectManager user={user} onSignOut={handleSignOut} isSuperAdmin={isSuperAdmin} />
          )}
        </div>
      </section>
      <Footer />
    </main>
  );
}

function ProjectManager({ user, onSignOut, isSuperAdmin }: { user: User; onSignOut: () => void; isSuperAdmin: boolean }) {
  const [projects, setProjects] = useState<Project[]>([]);
  const [previewUrls, setPreviewUrls] = useState<Record<string, string>>({});
  const [editing, setEditing] = useState<Project | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [draft, setDraft] = useState<ProjectDraft>(emptyDraft);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [localPreview, setLocalPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [busyProjectId, setBusyProjectId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<Feedback | null>(null);

  const refreshProjects = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false });

    if (error) {
      setFeedback({ kind: "error", message: "Project entries could not be loaded. Refresh and try again." });
      setLoading(false);
      return;
    }

    const rows = data ?? [];
    setProjects(rows);
    const previews: Record<string, string> = {};
    for (const project of rows) {
      if (!project.image_url) continue;
      const { data: signedImage } = await supabase.storage
        .from(PROJECT_IMAGE_BUCKET)
        .createSignedUrl(project.image_url, 60 * 60);
      if (signedImage?.signedUrl) previews[project.id] = signedImage.signedUrl;
    }
    setPreviewUrls(previews);
    setLoading(false);
  }, []);

  useEffect(() => {
    void refreshProjects();
  }, [refreshProjects]);

  useEffect(() => {
    if (!selectedFile) {
      setLocalPreview(null);
      return;
    }
    const objectUrl = URL.createObjectURL(selectedFile);
    setLocalPreview(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [selectedFile]);

  function startNewProject() {
    setEditing(null);
    setDraft(emptyDraft);
    setSelectedFile(null);
    setFormOpen(true);
    setFeedback(null);
  }

  function startEditing(project: Project) {
    setEditing(project);
    setDraft({
      title: project.title,
      sector: project.sector,
      location: project.location,
      summary: project.summary,
      specification: project.specification,
      image_alt: project.image_alt,
      sort_order: String(project.sort_order),
      published: project.published,
    });
    setSelectedFile(null);
    setFormOpen(true);
    setFeedback(null);
  }

  function closeForm() {
    setFormOpen(false);
    setEditing(null);
    setDraft(emptyDraft);
    setSelectedFile(null);
  }

  function handleImageChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.currentTarget.files?.[0] ?? null;
    if (!file) {
      setSelectedFile(null);
      return;
    }
    if (!isValidProjectImage(file)) {
      setFeedback({ kind: "error", message: "Choose a JPEG, PNG or WebP image no larger than 10 MB." });
      event.currentTarget.value = "";
      setSelectedFile(null);
      return;
    }
    setFeedback(null);
    setSelectedFile(file);
  }

  async function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback(null);
    const sortOrder = Number(draft.sort_order);
    if (!Number.isInteger(sortOrder) || sortOrder < 0) {
      setFeedback({ kind: "error", message: "Display order must be a whole number of zero or more." });
      return;
    }

    setSaving(true);
    let uploadedPath: string | null = null;
    if (selectedFile) {
      const extension = selectedFile.type === "image/jpeg" ? "jpg" : selectedFile.type === "image/png" ? "png" : "webp";
      uploadedPath = `projects/${crypto.randomUUID()}.${extension}`;
      const { error: uploadError } = await supabase.storage
        .from(PROJECT_IMAGE_BUCKET)
        .upload(uploadedPath, selectedFile, {
          cacheControl: "3600",
          contentType: selectedFile.type,
          upsert: false,
        });
      if (uploadError) {
        setSaving(false);
        setFeedback({ kind: "error", message: "The photo could not be uploaded. Please try again." });
        return;
      }
    }

    const payload: Database["public"]["Tables"]["projects"]["Insert"] = {
      title: draft.title.trim(),
      sector: draft.sector.trim(),
      location: draft.location.trim(),
      summary: draft.summary.trim(),
      specification: draft.specification.trim(),
      image_alt: draft.image_alt.trim(),
      image_url: uploadedPath ?? editing?.image_url ?? null,
      sort_order: sortOrder,
      published: draft.published,
    };

    let saveError: { message: string } | null = null;
    if (editing) {
      const { error } = await supabase.from("projects").update(payload).eq("id", editing.id);
      saveError = error;
    } else {
      const { error } = await supabase.from("projects").insert(payload);
      saveError = error;
    }

    if (saveError) {
      if (uploadedPath) await supabase.storage.from(PROJECT_IMAGE_BUCKET).remove([uploadedPath]);
      setSaving(false);
      setFeedback({ kind: "error", message: "The project could not be saved. Check the fields and try again." });
      return;
    }

    if (editing?.image_url && uploadedPath && editing.image_url !== uploadedPath) {
      await supabase.storage.from(PROJECT_IMAGE_BUCKET).remove([editing.image_url]);
    }
    setSaving(false);
    setFeedback({ kind: "success", message: editing ? "Project updated." : "Project added." });
    closeForm();
    await refreshProjects();
  }

  async function togglePublished(project: Project) {
    setBusyProjectId(project.id);
    const { data, error } = await supabase
      .from("projects")
      .update({ published: !project.published })
      .eq("id", project.id)
      .select("*")
      .single();
    setBusyProjectId(null);
    if (error) {
      setFeedback({ kind: "error", message: "The publish status could not be changed." });
      return;
    }
    setProjects((current) => current.map((item) => (item.id === data.id ? data : item)));
    setFeedback({ kind: "success", message: data.published ? "Project published." : "Project returned to draft." });
    await refreshProjects();
  }

  async function deleteProject(project: Project) {
    if (!window.confirm(`Delete “${project.title}”? This cannot be undone.`)) return;
    setBusyProjectId(project.id);
    const { error } = await supabase.from("projects").delete().eq("id", project.id);
    setBusyProjectId(null);
    if (error) {
      setFeedback({ kind: "error", message: "The project could not be deleted." });
      return;
    }
    if (project.image_url) await supabase.storage.from(PROJECT_IMAGE_BUCKET).remove([project.image_url]);
    setFeedback({ kind: "success", message: "Project deleted." });
    await refreshProjects();
  }

  return (
    <div>
      <div className="flex flex-col gap-5 border-b border-border pb-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow">Signed in as {user.email}</p>
          <h2 className="mt-3 font-display text-3xl">Portfolio entries</h2>
          <p className="mt-2 text-sm text-muted-foreground">Drafts remain private until published.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button type="button" onClick={startNewProject}>
            <Plus aria-hidden /> Add project
          </Button>
          <Button type="button" variant="outline" onClick={onSignOut}>
            <LogOut aria-hidden /> Sign out
          </Button>
        </div>
      </div>

      {feedback && <div className="mt-6"><FeedbackMessage feedback={feedback} /></div>}

      {isSuperAdmin && <CdkUserAccessManager currentUserId={user.id} />}

      <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        {formOpen && (
          <form onSubmit={handleSave} className="border border-border p-6 md:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="eyebrow">{editing ? "Edit entry" : "New entry"}</p>
                <h3 className="mt-3 font-display text-2xl">Project details</h3>
              </div>
              <Button type="button" variant="ghost" size="icon" aria-label="Close project form" onClick={closeForm}>
                <X aria-hidden />
              </Button>
            </div>

            <div className="mt-7 space-y-5">
              <Field label="Project title" id="project-title">
                <Input id="project-title" required maxLength={160} value={draft.title} onChange={(event) => setDraft({ ...draft, title: event.target.value })} />
              </Field>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Sector" id="project-sector">
                  <Input id="project-sector" list="project-sector-options" required maxLength={80} value={draft.sector} onChange={(event) => setDraft({ ...draft, sector: event.target.value })} />
                  <datalist id="project-sector-options">
                    <option value="Residential" />
                    <option value="Hospitality" />
                    <option value="Commercial" />
                    <option value="Public" />
                  </datalist>
                </Field>
                <Field label="Location" id="project-location">
                  <Input id="project-location" required maxLength={120} value={draft.location} onChange={(event) => setDraft({ ...draft, location: event.target.value })} />
                </Field>
              </div>
              <Field label="Project summary" id="project-summary">
                <Textarea id="project-summary" required maxLength={1200} rows={4} value={draft.summary} onChange={(event) => setDraft({ ...draft, summary: event.target.value })} />
              </Field>
              <Field label="Tile specification (optional)" id="project-specification">
                <Input id="project-specification" maxLength={240} value={draft.specification} onChange={(event) => setDraft({ ...draft, specification: event.target.value })} />
              </Field>
              <Field label="Project photo (optional)" id="project-photo">
                <Input id="project-photo" type="file" accept="image/jpeg,image/png,image/webp" onChange={handleImageChange} />
                <p className="text-[11px] leading-relaxed text-muted-foreground">JPEG, PNG or WebP · maximum 10 MB</p>
              </Field>
              <Field label="Photo description" id="project-image-alt">
                <Input id="project-image-alt" maxLength={160} value={draft.image_alt} onChange={(event) => setDraft({ ...draft, image_alt: event.target.value })} />
              </Field>
              {(localPreview || (editing && previewUrls[editing.id])) && (
                <img
                  src={localPreview ?? (editing ? previewUrls[editing.id] : undefined)}
                  alt={draft.image_alt || draft.title || "Project photo preview"}
                  className="aspect-[4/3] w-full border border-border object-cover"
                />
              )}
              <div className="grid gap-5 sm:grid-cols-2 sm:items-end">
                <Field label="Display order" id="project-sort-order">
                  <Input id="project-sort-order" type="number" min="0" step="1" required value={draft.sort_order} onChange={(event) => setDraft({ ...draft, sort_order: event.target.value })} />
                </Field>
                <div className="flex items-center gap-3 pb-2">
                  <Switch id="project-published" checked={draft.published} onCheckedChange={(checked) => setDraft({ ...draft, published: checked })} />
                  <Label htmlFor="project-published">Published on the website</Label>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 pt-2">
                <Button type="submit" disabled={saving}>
                  <ImagePlus aria-hidden /> {saving ? "Saving…" : editing ? "Save changes" : "Add project"}
                </Button>
                <Button type="button" variant="outline" onClick={closeForm}>Cancel</Button>
              </div>
            </div>
          </form>
        )}

        <div className={formOpen ? "lg:col-start-2" : "lg:col-span-2"}>
          <div className="flex items-baseline justify-between gap-4">
            <div>
              <p className="eyebrow">Content</p>
              <h3 className="mt-3 font-display text-2xl">{projects.length} {projects.length === 1 ? "entry" : "entries"}</h3>
            </div>
            {loading && <span className="text-xs text-muted-foreground">Loading…</span>}
          </div>
          {projects.length === 0 && !loading ? (
            <div className="mt-6 border-y border-border py-12">
              <p className="font-display text-2xl">No project entries yet.</p>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
                Add a project when its title, location, description and approved photo are ready.
              </p>
            </div>
          ) : (
            <div className="mt-6 divide-y divide-border border-y border-border">
              {projects.map((project) => (
                <article key={project.id} className="grid gap-5 py-6 sm:grid-cols-[160px_minmax(0,1fr)]">
                  <div className="aspect-[4/3] overflow-hidden bg-muted">
                    {previewUrls[project.id] ? (
                      <img src={previewUrls[project.id]} alt={project.image_alt || project.title} className="h-full w-full object-cover" />
                    ) : (
                      <ImagePlaceholder label={`${project.sector} — ${project.title}`} ratio="4 / 3" className="h-full w-full border-0" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="eyebrow">{project.sector} · {project.location}</p>
                        <h4 className="mt-2 break-words font-display text-2xl">{project.title}</h4>
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                        {project.published ? <Eye aria-hidden className="h-3.5 w-3.5" /> : <EyeOff aria-hidden className="h-3.5 w-3.5" />}
                        {project.published ? "Published" : "Draft"}
                      </span>
                    </div>
                    <p className="mt-3 line-clamp-2 text-[13px] leading-relaxed text-muted-foreground">{project.summary}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      <Button type="button" size="sm" variant="outline" disabled={busyProjectId === project.id} onClick={() => startEditing(project)}>
                        <Pencil aria-hidden /> Edit
                      </Button>
                      <Button type="button" size="sm" variant="outline" disabled={busyProjectId === project.id} onClick={() => void togglePublished(project)}>
                        {project.published ? <EyeOff aria-hidden /> : <Eye aria-hidden />}
                        {project.published ? "Unpublish" : "Publish"}
                      </Button>
                      <Button type="button" size="sm" variant="destructive" disabled={busyProjectId === project.id} onClick={() => void deleteProject(project)}>
                        <Trash2 aria-hidden /> Delete
                      </Button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Field({ label, id, children }: { label: string; id: string; children: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      {children}
    </div>
  );
}

function FeedbackMessage({ feedback }: { feedback: Feedback }) {
  return (
    <p
      aria-live="polite"
      className={feedback.kind === "error" ? "text-sm text-destructive" : "text-sm text-foreground"}
    >
      {feedback.message}
    </p>
  );
}