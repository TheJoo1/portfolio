"use client";

import React, { useState, useEffect } from "react";
import { 
  Lock, LayoutDashboard, Briefcase, Code2, Mail, Settings, 
  Plus, Edit2, Trash2, LogOut, Check, X, ShieldAlert, Loader2,
  CheckSquare, ArrowUpRight, Upload, Sparkles, CheckSquare2
} from "lucide-react";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import { getProjects, getExperience, getSkills, getSettings, getMessages, markMessageAsRead, deleteMessage, SettingsData } from "@/lib/db";
import { Project, Experience, Skill } from "@/lib/mockData";

export default function AdminDashboard() {
  // Auth state
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState("");
  const [isMockSession, setIsMockSession] = useState(false);

  // Active Tab
  const [activeTab, setActiveTab] = useState<"projects" | "experience" | "skills" | "messages" | "settings">("projects");

  // Data states
  const [projects, setProjects] = useState<Project[]>([]);
  const [experience, setExperience] = useState<Experience[]>([]);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [messages, setMessages] = useState<any[]>([]);
  const [settingSummary, setSettingSummary] = useState("");
  const [profileImgUrl, setProfileImgUrl] = useState("");
  const [cvUrl, setCvUrl] = useState("");
  const [isAvailableForHire, setIsAvailableForHire] = useState(true);

  // Loading states
  const [dataLoading, setDataLoading] = useState(false);
  const [uploading, setUploading] = useState<"avatar" | "cv" | null>(null);

  // Modal control states
  const [projectModalOpen, setProjectModalOpen] = useState(false);
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  
  const [experienceModalOpen, setExperienceModalOpen] = useState(false);
  const [activeExperience, setActiveExperience] = useState<Experience | null>(null);

  const [skillModalOpen, setSkillModalOpen] = useState(false);
  const [activeSkill, setActiveSkill] = useState<Skill | null>(null);

  // Check Supabase Auth Session
  useEffect(() => {
    if (!isSupabaseConfigured) {
      // Offline/Mock mode
      const session = localStorage.getItem("portfolio_mock_admin");
      if (session === "true") {
        setIsLoggedIn(true);
        setIsMockSession(true);
      }
      return;
    }

    const checkSession = async () => {
      const { data } = await supabase.auth.getSession();
      if (data?.session) {
        setIsLoggedIn(true);
      }
    };
    checkSession();

    const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsLoggedIn(!!session);
    });

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, []);

  // Fetch all data when logged in
  useEffect(() => {
    if (!isLoggedIn) return;

    const fetchAllData = async () => {
      setDataLoading(true);
      try {
        const [p, exp, sk, sett, msg] = await Promise.all([
          getProjects(),
          getExperience(),
          getSkills(),
          getSettings(),
          getMessages()
        ]);
        setProjects(p);
        setExperience(exp);
        setSkills(sk);
        setSettingSummary(sett.about_summary);
        setProfileImgUrl(sett.profile_image_url);
        setCvUrl(sett.cv_url);
        setIsAvailableForHire(sett.is_available_for_hire);
        setMessages(msg);
      } catch (err) {
        console.error("Failed to load admin data:", err);
      } finally {
        setDataLoading(false);
      }
    };

    fetchAllData();
  }, [isLoggedIn]);

  // Auth actions
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthLoading(true);
    setAuthError("");

    if (!email || !password) {
      setAuthError("Email and password are required.");
      setAuthLoading(false);
      return;
    }

    // Restriction check
    if (email !== "youssefhany200610@gmail.com" && isSupabaseConfigured) {
      setAuthError("Access restricted. Only the portfolio owner can sign in.");
      setAuthLoading(false);
      return;
    }

    if (!isSupabaseConfigured) {
      // Mock Login bypass
      if (email === "youssefhany200610@gmail.com" && password === "admin123") {
        setIsLoggedIn(true);
        setIsMockSession(true);
        localStorage.setItem("portfolio_mock_admin", "true");
      } else {
        setAuthError("Mock mode: Use owner email and password 'admin123' to test.");
      }
      setAuthLoading(false);
      return;
    }

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;
      setIsLoggedIn(true);
    } catch (err: any) {
      setAuthError(err.message || "Invalid credentials.");
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    if (isMockSession) {
      setIsLoggedIn(false);
      setIsMockSession(false);
      localStorage.removeItem("portfolio_mock_admin");
      return;
    }

    await supabase.auth.signOut();
    setIsLoggedIn(false);
  };

  // CRUD actions helper (Mock vs Supabase)
  const refreshData = async () => {
    const p = await getProjects();
    const exp = await getExperience();
    const sk = await getSkills();
    const sett = await getSettings();
    const msg = await getMessages();
    setProjects(p);
    setExperience(exp);
    setSkills(sk);
    setSettingSummary(sett.about_summary);
    setProfileImgUrl(sett.profile_image_url);
    setCvUrl(sett.cv_url);
    setIsAvailableForHire(sett.is_available_for_hire);
    setMessages(msg);
  };

  // FILE UPLOAD UTILITY
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, type: "avatar" | "cv") => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!isSupabaseConfigured) {
      alert("Mock mode: Simulated upload. A local preview URL will be used.");
      const mockUrl = URL.createObjectURL(file);
      if (type === "avatar") setProfileImgUrl(mockUrl);
      if (type === "cv") setCvUrl(mockUrl);
      e.target.value = "";
      return;
    }

    setUploading(type);
    try {
      const bucketName = "portfolio";
      const filePath = `${type === "avatar" ? "avatar" : "cv"}/${Date.now()}-${file.name}`;
      
      const { data, error } = await supabase.storage
        .from(bucketName)
        .upload(filePath, file, { cacheControl: "3600", upsert: true });

      if (error) throw error;

      const { data: urlData } = supabase.storage
        .from(bucketName)
        .getPublicUrl(data.path);

      const publicUrl = urlData.publicUrl;

      if (type === "avatar") {
        setProfileImgUrl(publicUrl);
        await handleSaveSettings(settingSummary, publicUrl, cvUrl, isAvailableForHire);
      } else {
        setCvUrl(publicUrl);
        await handleSaveSettings(settingSummary, profileImgUrl, publicUrl, isAvailableForHire);
      }
      alert("File uploaded and saved successfully!");
    } catch (err: any) {
      console.error(err);
      alert("Upload failed: " + (err.message || "Make sure you have created a public bucket named 'portfolio' in Supabase storage."));
    } finally {
      setUploading(null);
      e.target.value = "";
    }
  };

  // SAVE SETTINGS
  const handleSaveSettings = async (summary: string, avatar: string, cv: string, available: boolean) => {
    if (!isSupabaseConfigured) {
      setSettingSummary(summary);
      setProfileImgUrl(avatar);
      setCvUrl(cv);
      setIsAvailableForHire(available);
      alert("Mock mode: Settings saved to component state.");
      return;
    }

    try {
      const updates = [
        { key: "about_summary", value: summary },
        { key: "profile_image_url", value: avatar },
        { key: "cv_url", value: cv },
        { key: "is_available_for_hire", value: available ? "true" : "false" }
      ];

      for (const item of updates) {
        await supabase
          .from("settings")
          .upsert([{ key: item.key, value: item.value }]);
      }
      
      alert("Settings updated successfully!");
      refreshData();
    } catch (err: any) {
      alert("Failed to save settings: " + err.message);
    }
  };

  // MESSAGE MANAGEMENT
  const handleToggleRead = async (id: string, currentRead: boolean) => {
    await markMessageAsRead(id, !currentRead);
    refreshData();
  };

  const handleDeleteMessage = async (id: string) => {
    if (!confirm("Are you sure you want to delete this message?")) return;
    await deleteMessage(id);
    refreshData();
  };

  // PROJECT ACTIONS
  const handleSaveProject = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    const projectData = {
      title: formData.get("title") as string,
      description: formData.get("description") as string,
      problem: formData.get("problem") as string,
      solution: formData.get("solution") as string,
      architecture: formData.get("architecture") as string,
      result: formData.get("result") as string,
      tech_stack: (formData.get("tech_stack") as string).split(",").map(t => t.trim()).filter(Boolean),
      cover_image: (formData.get("cover_image") as string) || "/images/project_movie_mockup.png",
      gallery_images: activeProject?.gallery_images || [],
      github_url: formData.get("github_url") as string,
      demo_url: (formData.get("demo_url") as string) || undefined,
      featured: formData.get("featured") === "true",
      display_order: parseInt(formData.get("display_order") as string || "0")
    };

    if (!isSupabaseConfigured) {
      if (activeProject) {
        // Edit mock
        setProjects(prev => prev.map(p => p.title === activeProject.title ? { ...p, ...projectData } : p));
      } else {
        // Add mock
        setProjects(prev => [...prev, projectData]);
      }
      setProjectModalOpen(false);
      return;
    }

    try {
      if (activeProject?.id) {
        // Update
        const { error } = await supabase
          .from("projects")
          .update(projectData)
          .eq("id", activeProject.id);
        if (error) throw error;
      } else {
        // Insert
        const { error } = await supabase
          .from("projects")
          .insert([projectData]);
        if (error) throw error;
      }
      setProjectModalOpen(false);
      refreshData();
    } catch (err: any) {
      alert("Failed to save project: " + err.message);
    }
  };

  const handleDeleteProject = async (project: Project) => {
    if (!confirm(`Are you sure you want to delete "${project.title}"?`)) return;

    if (!isSupabaseConfigured) {
      setProjects(prev => prev.filter(p => p.title !== project.title));
      return;
    }

    try {
      const { error } = await supabase.from("projects").delete().eq("id", project.id);
      if (error) throw error;
      refreshData();
    } catch (err: any) {
      alert("Failed to delete project: " + err.message);
    }
  };

  // EXPERIENCE ACTIONS
  const handleSaveExperience = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    const expData = {
      company: formData.get("company") as string,
      role: formData.get("role") as string,
      location: formData.get("location") as string,
      start_date: formData.get("start_date") as string,
      end_date: formData.get("end_date") as string || "Present",
      is_present: formData.get("is_present") === "true",
      bullet_points: (formData.get("bullet_points") as string).split("\n").map(b => b.trim()).filter(Boolean),
      display_order: parseInt(formData.get("display_order") as string || "0")
    };

    if (!isSupabaseConfigured) {
      if (activeExperience) {
        setExperience(prev => prev.map(ex => ex.company === activeExperience.company ? { ...ex, ...expData } : ex));
      } else {
        setExperience(prev => [...prev, expData]);
      }
      setExperienceModalOpen(false);
      return;
    }

    try {
      if (activeExperience?.id) {
        const { error } = await supabase
          .from("experience")
          .update(expData)
          .eq("id", activeExperience.id);
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from("experience")
          .insert([expData]);
        if (error) throw error;
      }
      setExperienceModalOpen(false);
      refreshData();
    } catch (err: any) {
      alert("Failed to save experience: " + err.message);
    }
  };

  const handleDeleteExperience = async (exp: Experience) => {
    if (!confirm(`Are you sure you want to delete experience at "${exp.company}"?`)) return;

    if (!isSupabaseConfigured) {
      setExperience(prev => prev.filter(ex => ex.company !== exp.company));
      return;
    }

    try {
      const { error } = await supabase.from("experience").delete().eq("id", exp.id);
      if (error) throw error;
      refreshData();
    } catch (err: any) {
      alert("Failed to delete experience: " + err.message);
    }
  };

  // SKILLS ACTIONS
  const handleSaveSkill = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    const skillData = {
      name: formData.get("name") as string,
      category: formData.get("category") as string,
      proficiency: formData.get("proficiency") as string,
      icon_name: formData.get("icon_name") as string || "FaAndroid",
      display_order: parseInt(formData.get("display_order") as string || "0")
    };

    if (!isSupabaseConfigured) {
      if (activeSkill) {
        setSkills(prev => prev.map(s => s.name === activeSkill.name ? { ...s, ...skillData } : s));
      } else {
        setSkills(prev => [...prev, skillData]);
      }
      setSkillModalOpen(false);
      return;
    }

    try {
      if (activeSkill?.id) {
        const { error } = await supabase
          .from("skills")
          .update(skillData)
          .eq("id", activeSkill.id);
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from("skills")
          .insert([skillData]);
        if (error) throw error;
      }
      setSkillModalOpen(false);
      refreshData();
    } catch (err: any) {
      alert("Failed to save skill: " + err.message);
    }
  };

  const handleDeleteSkill = async (skill: Skill) => {
    if (!confirm(`Are you sure you want to delete skill "${skill.name}"?`)) return;

    if (!isSupabaseConfigured) {
      setSkills(prev => prev.filter(s => s.name !== skill.name));
      return;
    }

    try {
      const { error } = await supabase.from("skills").delete().eq("id", skill.id);
      if (error) throw error;
      refreshData();
    } catch (err: any) {
      alert("Failed to delete skill: " + err.message);
    }
  };

  // --- RENDERS ---

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-dots bg-[#030712] text-white flex flex-col items-center justify-center p-4">
        {/* Warning Badge if not configured */}
        {!isSupabaseConfigured && (
          <div className="max-w-md w-full mb-6 p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 flex items-start gap-3 text-xs leading-relaxed">
            <ShieldAlert className="w-5 h-5 shrink-0 text-amber-400" />
            <div>
              <span className="font-bold">Offline / Mock Admin Mode Active</span>
              <p className="mt-1 opacity-80">
                Supabase credentials are not detected in `.env`. You can sign in using Youssef's email and password <strong>admin123</strong> to test the console interface. Edits will only persist in local component state!
              </p>
            </div>
          </div>
        )}

        <div className="max-w-md w-full p-8 rounded-2xl bg-[#0b1120] border border-slate-800 shadow-2xl space-y-6">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-500 flex items-center justify-center text-white mx-auto shadow-md shadow-cyan-500/10">
              <Lock className="w-6 h-6" />
            </div>
            <h1 className="text-2xl font-black font-display tracking-tight">Admin Authentication</h1>
            <p className="text-xs text-slate-400">Sign in to update projects, experience and settings without touching code.</p>
          </div>

          {authError && (
            <div className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs text-center font-semibold">
              {authError}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Email Address</label>
              <input 
                type="email" 
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="youssefhany200610@gmail.com"
                className="w-full px-4 py-3 rounded-lg bg-[#030712] border border-slate-800 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 outline-none text-sm text-white"
                required
                suppressHydrationWarning
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Password</label>
              <input 
                type="password" 
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-3 rounded-lg bg-[#030712] border border-slate-800 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 outline-none text-sm text-white"
                required
                suppressHydrationWarning
              />
            </div>

            <button 
              type="submit"
              disabled={authLoading}
              className="w-full py-3.5 bg-gradient-to-r from-cyan-400 to-indigo-500 hover:opacity-90 font-bold rounded-lg text-sm flex items-center justify-center gap-1.5 cursor-pointer shadow-lg shadow-cyan-500/10 transition active:scale-[0.99]"
            >
              {authLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Sign In to Console"}
            </button>
          </form>
          
          <div className="text-center border-t border-slate-800/60 pt-4">
            <a href="/" className="text-xs font-semibold text-slate-400 hover:text-cyan-400 transition">
              Return to Homepage
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#030712] text-slate-200 flex">
      {/* Sidebar navigation */}
      <aside className="w-64 bg-[#0b1120] border-r border-slate-800 hidden md:flex flex-col justify-between p-6">
        <div className="space-y-8">
          <div>
            <span className="text-[10px] font-black uppercase tracking-widest text-cyan-400 block mb-1">Developer Portal</span>
            <span className="text-lg font-black font-display text-white">Youssef Console</span>
          </div>

          <nav className="space-y-1">
            <button 
              onClick={() => setActiveTab("projects")}
              className={`w-full px-4 py-3 rounded-lg text-sm font-bold flex items-center gap-2.5 transition cursor-pointer ${
                activeTab === "projects" ? "bg-cyan-500/10 text-cyan-400" : "text-slate-400 hover:bg-slate-800/40 hover:text-white"
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              Projects
            </button>
            <button 
              onClick={() => setActiveTab("experience")}
              className={`w-full px-4 py-3 rounded-lg text-sm font-bold flex items-center gap-2.5 transition cursor-pointer ${
                activeTab === "experience" ? "bg-cyan-500/10 text-cyan-400" : "text-slate-400 hover:bg-slate-800/40 hover:text-white"
              }`}
            >
              <Briefcase className="w-4 h-4" />
              Experience
            </button>
            <button 
              onClick={() => setActiveTab("skills")}
              className={`w-full px-4 py-3 rounded-lg text-sm font-bold flex items-center gap-2.5 transition cursor-pointer ${
                activeTab === "skills" ? "bg-cyan-500/10 text-cyan-400" : "text-slate-400 hover:bg-slate-800/40 hover:text-white"
              }`}
            >
              <Code2 className="w-4 h-4" />
              Skills
            </button>
            <button 
              onClick={() => setActiveTab("messages")}
              className={`w-full px-4 py-3 rounded-lg text-sm font-bold flex items-center gap-2.5 transition cursor-pointer relative ${
                activeTab === "messages" ? "bg-cyan-500/10 text-cyan-400" : "text-slate-400 hover:bg-slate-800/40 hover:text-white"
              }`}
            >
              <Mail className="w-4 h-4" />
              Messages
              {messages.filter(m => !m.read).length > 0 && (
                <span className="absolute right-3 w-5 h-5 rounded-full bg-cyan-500 text-[10px] font-bold text-slate-950 flex items-center justify-center animate-pulse">
                  {messages.filter(m => !m.read).length}
                </span>
              )}
            </button>
            <button 
              onClick={() => setActiveTab("settings")}
              className={`w-full px-4 py-3 rounded-lg text-sm font-bold flex items-center gap-2.5 transition cursor-pointer ${
                activeTab === "settings" ? "bg-cyan-500/10 text-cyan-400" : "text-slate-400 hover:bg-slate-800/40 hover:text-white"
              }`}
            >
              <Settings className="w-4 h-4" />
              Settings
            </button>
          </nav>
        </div>

        <div className="space-y-4">
          {isMockSession && (
            <div className="p-3.5 rounded-lg bg-amber-500/5 border border-amber-500/15 text-[10px] text-amber-400 leading-normal">
              Running locally in offline simulation. Changes will not be saved permanently.
            </div>
          )}
          <button 
            onClick={handleLogout}
            className="w-full py-2.5 rounded-lg text-sm font-bold border border-slate-800 hover:bg-rose-500/10 hover:text-rose-400 flex items-center justify-center gap-1.5 transition cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main panel */}
      <main className="flex-1 p-6 md:p-10 overflow-y-auto max-h-screen">
        {/* Header toolbar */}
        <div className="flex items-center justify-between border-b border-slate-800/60 pb-6 mb-8">
          <div>
            <h2 className="text-2xl font-black font-display capitalize text-white">{activeTab} Manager</h2>
            <p className="text-xs text-slate-400 mt-1">Control your portfolio content dynamically.</p>
          </div>
          
          <div className="flex items-center gap-3">
            <a 
              href="/" 
              target="_blank"
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-xs font-bold rounded-lg flex items-center gap-1 transition"
            >
              Visit Live Site
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <button 
              onClick={handleLogout}
              className="md:hidden p-2 bg-slate-800 hover:bg-rose-500/15 text-slate-400 hover:text-rose-400 rounded-lg"
              title="Logout"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Mobile Tab bar Selector */}
        <div className="flex overflow-x-auto gap-1 border-b border-slate-800/40 pb-3 mb-6 md:hidden">
          {["projects", "experience", "skills", "messages", "settings"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`px-4 py-2 rounded-lg text-xs font-bold capitalize shrink-0 ${
                activeTab === tab ? "bg-cyan-500/15 text-cyan-400" : "text-slate-400"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* --- MAIN TAB CONTENT RENDERERS --- */}

        {dataLoading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-3">
            <Loader2 className="w-8 h-8 animate-spin text-cyan-400" />
            <span className="text-sm text-slate-400">Loading catalog elements...</span>
          </div>
        ) : (
          <>
            {/* PROJECTS TAB */}
            {activeTab === "projects" && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-bold text-white">Project Case Studies ({projects.length})</h3>
                  <button 
                    onClick={() => { setActiveProject(null); setProjectModalOpen(true); }}
                    className="px-4 py-2 bg-cyan-400 hover:opacity-90 text-slate-950 font-bold rounded-lg text-xs flex items-center gap-1 cursor-pointer transition"
                  >
                    <Plus className="w-4 h-4" />
                    New Project
                  </button>
                </div>

                <div className="bg-[#0b1120] border border-slate-800 rounded-xl overflow-hidden shadow-xl">
                  <table className="w-full text-left border-collapse text-sm text-slate-300">
                    <thead>
                      <tr className="border-b border-slate-800 bg-slate-800/30 text-xs font-black uppercase text-slate-400">
                        <th className="p-4">Title</th>
                        <th className="p-4 hidden sm:table-cell">Tech Stack</th>
                        <th className="p-4 text-center">Featured</th>
                        <th className="p-4 text-center">Order</th>
                        <th className="p-4 text-center">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {projects.map((proj, i) => (
                        <tr key={i} className="border-b border-slate-800/60 hover:bg-slate-800/10 transition">
                          <td className="p-4 font-bold text-white">{proj.title}</td>
                          <td className="p-4 hidden sm:table-cell text-xs max-w-xs truncate">
                            {proj.tech_stack.join(", ")}
                          </td>
                          <td className="p-4 text-center">
                            {proj.featured ? (
                              <span className="px-2 py-0.5 rounded-full text-[9px] bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 font-bold">Featured</span>
                            ) : (
                              <span className="text-[10px] text-slate-500 font-bold">No</span>
                            )}
                          </td>
                          <td className="p-4 text-center text-xs font-bold">{proj.display_order}</td>
                          <td className="p-4">
                            <div className="flex justify-center items-center gap-2">
                              <button 
                                onClick={() => { setActiveProject(proj); setProjectModalOpen(true); }}
                                className="p-1.5 hover:bg-slate-800 text-slate-400 hover:text-cyan-400 rounded-md transition"
                                title="Edit"
                              >
                                <Edit2 className="w-4 h-4" />
                              </button>
                              <button 
                                onClick={() => handleDeleteProject(proj)}
                                className="p-1.5 hover:bg-slate-800 text-slate-400 hover:text-rose-400 rounded-md transition"
                                title="Delete"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* EXPERIENCE TAB */}
            {activeTab === "experience" && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-bold text-white">Work History ({experience.length})</h3>
                  <button 
                    onClick={() => { setActiveExperience(null); setExperienceModalOpen(true); }}
                    className="px-4 py-2 bg-cyan-400 hover:opacity-90 text-slate-950 font-bold rounded-lg text-xs flex items-center gap-1 cursor-pointer transition"
                  >
                    <Plus className="w-4 h-4" />
                    New Entry
                  </button>
                </div>

                <div className="bg-[#0b1120] border border-slate-800 rounded-xl overflow-hidden shadow-xl">
                  <table className="w-full text-left border-collapse text-sm text-slate-300">
                    <thead>
                      <tr className="border-b border-slate-800 bg-slate-800/30 text-xs font-black uppercase text-slate-400">
                        <th className="p-4">Company</th>
                        <th className="p-4">Role</th>
                        <th className="p-4 hidden sm:table-cell">Duration</th>
                        <th className="p-4 text-center">Order</th>
                        <th className="p-4 text-center">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {experience.map((exp, i) => (
                        <tr key={i} className="border-b border-slate-800/60 hover:bg-slate-800/10 transition">
                          <td className="p-4 font-bold text-white">{exp.company}</td>
                          <td className="p-4 text-xs font-medium text-slate-300">{exp.role}</td>
                          <td className="p-4 hidden sm:table-cell text-xs">{exp.start_date} – {exp.end_date}</td>
                          <td className="p-4 text-center text-xs font-bold">{exp.display_order}</td>
                          <td className="p-4">
                            <div className="flex justify-center items-center gap-2">
                              <button 
                                onClick={() => { setActiveExperience(exp); setExperienceModalOpen(true); }}
                                className="p-1.5 hover:bg-slate-800 text-slate-400 hover:text-cyan-400 rounded-md transition"
                              >
                                <Edit2 className="w-4 h-4" />
                              </button>
                              <button 
                                onClick={() => handleDeleteExperience(exp)}
                                className="p-1.5 hover:bg-slate-800 text-slate-400 hover:text-rose-400 rounded-md transition"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* SKILLS TAB */}
            {activeTab === "skills" && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-bold text-white">Skills Matrix ({skills.length})</h3>
                  <button 
                    onClick={() => { setActiveSkill(null); setSkillModalOpen(true); }}
                    className="px-4 py-2 bg-cyan-400 hover:opacity-90 text-slate-950 font-bold rounded-lg text-xs flex items-center gap-1 cursor-pointer transition"
                  >
                    <Plus className="w-4 h-4" />
                    New Skill
                  </button>
                </div>

                <div className="bg-[#0b1120] border border-slate-800 rounded-xl overflow-hidden shadow-xl">
                  <table className="w-full text-left border-collapse text-sm text-slate-300">
                    <thead>
                      <tr className="border-b border-slate-800 bg-slate-800/30 text-xs font-black uppercase text-slate-400">
                        <th className="p-4">Skill Name</th>
                        <th className="p-4">Category</th>
                        <th className="p-4 hidden sm:table-cell">Proficiency</th>
                        <th className="p-4 text-center">Order</th>
                        <th className="p-4 text-center">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {skills.map((skill, i) => (
                        <tr key={i} className="border-b border-slate-800/60 hover:bg-slate-800/10 transition">
                          <td className="p-4 font-bold text-white">{skill.name}</td>
                          <td className="p-4 text-xs font-semibold text-cyan-400">{skill.category}</td>
                          <td className="p-4 hidden sm:table-cell text-xs uppercase font-black">{skill.proficiency || "N/A"}</td>
                          <td className="p-4 text-center text-xs font-bold">{skill.display_order}</td>
                          <td className="p-4">
                            <div className="flex justify-center items-center gap-2">
                              <button 
                                onClick={() => { setActiveSkill(skill); setSkillModalOpen(true); }}
                                className="p-1.5 hover:bg-slate-800 text-slate-400 hover:text-cyan-400 rounded-md transition"
                              >
                                <Edit2 className="w-4 h-4" />
                              </button>
                              <button 
                                onClick={() => handleDeleteSkill(skill)}
                                className="p-1.5 hover:bg-slate-800 text-slate-400 hover:text-rose-400 rounded-md transition"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* MESSAGES TAB */}
            {activeTab === "messages" && (
              <div className="space-y-6">
                <h3 className="text-lg font-bold text-white">Contact-Form Submissions ({messages.length})</h3>

                <div className="space-y-4">
                  {messages.length === 0 ? (
                    <div className="p-8 rounded-xl bg-[#0b1120] border border-slate-800 text-center text-slate-400">
                      No messages received yet.
                    </div>
                  ) : (
                    messages.map((msg, i) => (
                      <div 
                        key={i} 
                        className={`p-6 rounded-xl border transition flex flex-col justify-between gap-4 ${
                          msg.read 
                            ? "bg-[#0b1120] border-slate-800/80 text-slate-400" 
                            : "bg-[#0f172a] border-cyan-500/30 text-slate-200 shadow-md shadow-cyan-500/5"
                        }`}
                      >
                        <div className="space-y-2">
                          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-850 pb-2">
                            <div>
                              <strong className="text-white text-base block">{msg.name}</strong>
                              <a href={`mailto:${msg.email}`} className="text-xs text-cyan-400 hover:underline">{msg.email}</a>
                            </div>
                            <div className="flex items-center gap-3">
                              <span className="text-[10px] text-slate-500 font-semibold">
                                {new Date(msg.created_at).toLocaleString()}
                              </span>
                              {!msg.read && (
                                <span className="px-2 py-0.5 rounded-full text-[9px] bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 font-bold">New</span>
                              )}
                            </div>
                          </div>
                          
                          <div>
                            <strong className="text-xs uppercase tracking-wider text-slate-400 block mb-1">Subject:</strong>
                            <p className="text-sm font-semibold text-slate-300">{msg.subject || "(No Subject)"}</p>
                          </div>
                          
                          <div>
                            <strong className="text-xs uppercase tracking-wider text-slate-400 block mb-1">Message:</strong>
                            <p className="text-sm bg-slate-950/40 p-4 rounded-lg border border-slate-850 text-slate-300 whitespace-pre-wrap leading-relaxed">
                              {msg.message}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 justify-end pt-2 border-t border-slate-800/40">
                          <button
                            onClick={() => handleToggleRead(msg.id, msg.read)}
                            className="px-3.5 py-1.5 rounded-lg border border-slate-800 hover:bg-slate-800 text-xs font-bold flex items-center gap-1 transition cursor-pointer"
                          >
                            {msg.read ? (
                              <>
                                <X className="w-3.5 h-3.5 text-amber-500" />
                                Mark Unread
                              </>
                            ) : (
                              <>
                                <Check className="w-3.5 h-3.5 text-emerald-500" />
                                Mark Read
                              </>
                            )}
                          </button>
                          <button
                            onClick={() => handleDeleteMessage(msg.id)}
                            className="px-3.5 py-1.5 rounded-lg border border-slate-800 hover:bg-rose-500/15 text-xs font-bold text-rose-400 flex items-center gap-1 transition cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            Delete
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {/* SETTINGS TAB */}
            {activeTab === "settings" && (
              <div className="space-y-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Text & Availability Settings */}
                  <div className="p-6 rounded-xl bg-[#0b1120] border border-slate-800 space-y-6">
                    <h3 className="text-lg font-bold text-white border-b border-slate-800 pb-3">General Settings</h3>
                    
                    <div className="space-y-4">
                      {/* Availability badge toggle */}
                      <div className="flex items-center justify-between p-4 rounded-lg bg-slate-900 border border-slate-800">
                        <div>
                          <strong className="text-sm font-bold text-white block">Available for Hire Badge</strong>
                          <span className="text-[10px] text-slate-400">Toggle whether visitors can see you are looking for roles.</span>
                        </div>
                        <button
                          onClick={() => setIsAvailableForHire(!isAvailableForHire)}
                          className={`w-14 h-7 rounded-full p-1 transition duration-200 cursor-pointer ${
                            isAvailableForHire ? "bg-cyan-500" : "bg-slate-700"
                          }`}
                        >
                          <div className={`w-5 h-5 rounded-full bg-slate-950 transition duration-200 transform ${
                            isAvailableForHire ? "translate-x-7" : "translate-x-0"
                          }`} />
                        </button>
                      </div>

                      {/* About summary text */}
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">About Narrative Summary</label>
                        <textarea
                          rows={8}
                          value={settingSummary}
                          onChange={e => setSettingSummary(e.target.value)}
                          className="w-full px-4 py-3 rounded-lg bg-[#030712] border border-slate-800 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 outline-none text-sm text-slate-300 resize-none"
                          placeholder="Your professional summary..."
                        />
                      </div>

                      <button
                        onClick={() => handleSaveSettings(settingSummary, profileImgUrl, cvUrl, isAvailableForHire)}
                        className="px-5 py-2.5 bg-cyan-400 hover:opacity-90 text-slate-950 font-bold rounded-lg text-xs cursor-pointer shadow-lg shadow-cyan-500/10 transition active:scale-[0.99]"
                      >
                        Save Config Text
                      </button>
                    </div>
                  </div>

                  {/* Asset File Uploads */}
                  <div className="p-6 rounded-xl bg-[#0b1120] border border-slate-800 space-y-6">
                    <h3 className="text-lg font-bold text-white border-b border-slate-800 pb-3">Asset Uploads</h3>

                    <div className="space-y-6">
                      {/* Avatar Image Uploader */}
                      <div className="space-y-3">
                        <strong className="text-sm font-bold text-white block">Profile Avatar Image</strong>
                        <div className="flex items-center gap-4">
                          <div className="relative w-16 h-16 rounded-xl overflow-hidden border border-slate-700 bg-slate-950 shrink-0">
                            {profileImgUrl ? (
                              <img src={profileImgUrl} alt="Avatar Preview" className="w-full h-full object-cover" />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-slate-600 text-xs">No image</div>
                            )}
                          </div>
                          <div className="flex-1">
                            <label className={`inline-flex items-center gap-1.5 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-xs font-bold rounded-lg cursor-pointer transition ${uploading ? "opacity-50 pointer-events-none" : ""}`}>
                              {uploading === "avatar" ? (
                                <>
                                  <Loader2 className="w-3.5 h-3.5 animate-spin text-cyan-400" />
                                  Uploading...
                                </>
                              ) : (
                                <>
                                  <Upload className="w-3.5 h-3.5" />
                                  Upload Profile Photo
                                </>
                              )}
                              <input 
                                type="file" 
                                accept="image/*" 
                                onChange={e => handleFileUpload(e, "avatar")} 
                                className="hidden" 
                                disabled={!!uploading}
                              />
                            </label>
                            <span className="block text-[9px] text-slate-500 mt-1">Recommended: Square PNG/JPG, up to 2MB.</span>
                          </div>
                        </div>
                      </div>

                      {/* CV PDF Uploader */}
                      <div className="space-y-3">
                        <strong className="text-sm font-bold text-white block">Downloadable CV (PDF)</strong>
                        <div className="flex items-center gap-4">
                          <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800 shrink-0 text-slate-500">
                            PDF
                          </div>
                          <div className="flex-1">
                            <label className={`inline-flex items-center gap-1.5 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-xs font-bold rounded-lg cursor-pointer transition ${uploading ? "opacity-50 pointer-events-none" : ""}`}>
                              {uploading === "cv" ? (
                                <>
                                  <Loader2 className="w-3.5 h-3.5 animate-spin text-cyan-400" />
                                  Uploading...
                                </>
                              ) : (
                                <>
                                  <Upload className="w-3.5 h-3.5" />
                                  Upload new CV (PDF)
                                </>
                              )}
                              <input 
                                type="file" 
                                accept="application/pdf" 
                                onChange={e => handleFileUpload(e, "cv")} 
                                className="hidden" 
                                disabled={!!uploading}
                              />
                            </label>
                            {cvUrl && (
                              <a href={cvUrl} target="_blank" className="block text-[10px] text-cyan-400 hover:underline mt-1 truncate">
                                View Current PDF File
                              </a>
                            )}
                            <span className="block text-[9px] text-slate-500 mt-1">Will replace the CV downloaded via the hero section button.</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </>
        )}

      {/* --- FORMS & MODALS --- */}

      {/* PROJECTS ADD/EDIT MODAL */}
      {projectModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-2xl bg-[#0b1120] border border-slate-800 rounded-2xl shadow-2xl p-6 sm:p-8 space-y-5 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-850 pb-3">
              <h4 className="text-lg font-bold text-white">{activeProject ? "Modify" : "Add"} Project Case Study</h4>
              <button onClick={() => setProjectModalOpen(false)} className="p-1 hover:bg-slate-850 rounded-lg"><X className="w-5 h-5 text-slate-400 hover:text-white" /></button>
            </div>

            <form onSubmit={handleSaveProject} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-400 mb-1.5">Project Title</label>
                  <input 
                    type="text" 
                    name="title" 
                    defaultValue={activeProject?.title || ""} 
                    placeholder="Movie Discovery Application" 
                    className="w-full px-3 py-2.5 rounded-lg bg-[#030712] border border-slate-800 text-sm text-slate-200 outline-none" 
                    required 
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-400 mb-1.5">Display Order</label>
                  <input 
                    type="number" 
                    name="display_order" 
                    defaultValue={activeProject?.display_order ?? 0} 
                    placeholder="0" 
                    className="w-full px-3 py-2.5 rounded-lg bg-[#030712] border border-slate-800 text-sm text-slate-200 outline-none" 
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-400 mb-1.5">Short Card Description</label>
                <textarea 
                  name="description" 
                  rows={2} 
                  defaultValue={activeProject?.description || ""} 
                  placeholder="A dynamic and production-ready movie discovery application..." 
                  className="w-full px-3 py-2.5 rounded-lg bg-[#030712] border border-slate-800 text-sm text-slate-200 outline-none resize-none" 
                  required 
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-400 mb-1.5">Problem Statement</label>
                  <textarea 
                    name="problem" 
                    rows={3} 
                    defaultValue={activeProject?.problem || ""} 
                    placeholder="What challenge does this project address?" 
                    className="w-full px-3 py-2.5 rounded-lg bg-[#030712] border border-slate-800 text-sm text-slate-200 outline-none resize-none" 
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-400 mb-1.5">Your Solution</label>
                  <textarea 
                    name="solution" 
                    rows={3} 
                    defaultValue={activeProject?.solution || ""} 
                    placeholder="How did you solve this challenge?" 
                    className="w-full px-3 py-2.5 rounded-lg bg-[#030712] border border-slate-800 text-sm text-slate-200 outline-none resize-none" 
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-400 mb-1.5">Software Architecture</label>
                  <textarea 
                    name="architecture" 
                    rows={3} 
                    defaultValue={activeProject?.architecture || ""} 
                    placeholder="Describe Clean Architecture / MVVM integrations..." 
                    className="w-full px-3 py-2.5 rounded-lg bg-[#030712] border border-slate-800 text-sm text-slate-200 outline-none resize-none" 
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-400 mb-1.5">Key Metrics & Results</label>
                  <textarea 
                    name="result" 
                    rows={3} 
                    defaultValue={activeProject?.result || ""} 
                    placeholder="What did the application achieve? (e.g. 60fps animations)" 
                    className="w-full px-3 py-2.5 rounded-lg bg-[#030712] border border-slate-800 text-sm text-slate-200 outline-none resize-none" 
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-400 mb-1.5">Tech Stack (comma-separated)</label>
                  <input 
                    type="text" 
                    name="tech_stack" 
                    defaultValue={activeProject?.tech_stack.join(", ") || ""} 
                    placeholder="Kotlin, Jetpack Compose, Room" 
                    className="w-full px-3 py-2.5 rounded-lg bg-[#030712] border border-slate-800 text-sm text-slate-200 outline-none" 
                    required 
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-400 mb-1.5">Cover Image URL</label>
                  <input 
                    type="text" 
                    name="cover_image" 
                    defaultValue={activeProject?.cover_image || ""} 
                    placeholder="/images/project_movie_mockup.png" 
                    className="w-full px-3 py-2.5 rounded-lg bg-[#030712] border border-slate-800 text-sm text-slate-200 outline-none" 
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-400 mb-1.5">GitHub Repository Link</label>
                  <input 
                    type="url" 
                    name="github_url" 
                    defaultValue={activeProject?.github_url || ""} 
                    placeholder="https://github.com/..." 
                    className="w-full px-3 py-2.5 rounded-lg bg-[#030712] border border-slate-800 text-sm text-slate-200 outline-none" 
                    required 
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-400 mb-1.5">Live Demonstration Link (optional)</label>
                  <input 
                    type="url" 
                    name="demo_url" 
                    defaultValue={activeProject?.demo_url || ""} 
                    placeholder="https://play.google.com/..." 
                    className="w-full px-3 py-2.5 rounded-lg bg-[#030712] border border-slate-800 text-sm text-slate-200 outline-none" 
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-400 mb-1.5">Featured Status</label>
                <select 
                  name="featured" 
                  defaultValue={activeProject?.featured ? "true" : "false"}
                  className="w-full px-3 py-2.5 rounded-lg bg-[#030712] border border-slate-800 text-sm text-slate-200 outline-none"
                >
                  <option value="true">Yes, show on homepage grid</option>
                  <option value="false">No, hide from featured highlights</option>
                </select>
              </div>

              <div className="flex justify-end gap-3 pt-3 border-t border-slate-850">
                <button type="button" onClick={() => setProjectModalOpen(false)} className="px-4 py-2 border border-slate-850 hover:bg-slate-800 text-white font-bold rounded-lg">Cancel</button>
                <button type="submit" className="px-5 py-2 bg-cyan-400 hover:opacity-90 text-slate-950 font-bold rounded-lg">Save Project</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* EXPERIENCE ADD/EDIT MODAL */}
      {experienceModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-xl bg-[#0b1120] border border-slate-800 rounded-2xl shadow-2xl p-6 sm:p-8 space-y-5 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-850 pb-3">
              <h4 className="text-lg font-bold text-white">{activeExperience ? "Modify" : "Add"} Experience Entry</h4>
              <button onClick={() => setExperienceModalOpen(false)} className="p-1 hover:bg-slate-850 rounded-lg"><X className="w-5 h-5 text-slate-400 hover:text-white" /></button>
            </div>

            <form onSubmit={handleSaveExperience} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-400 mb-1.5">Company Name</label>
                  <input 
                    type="text" 
                    name="company" 
                    defaultValue={activeExperience?.company || ""} 
                    placeholder="Harvest (via DEPI)" 
                    className="w-full px-3 py-2.5 rounded-lg bg-[#030712] border border-slate-800 text-sm text-slate-200 outline-none" 
                    required 
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-400 mb-1.5">Role / Title</label>
                  <input 
                    type="text" 
                    name="role" 
                    defaultValue={activeExperience?.role || ""} 
                    placeholder="Android Developer Intern" 
                    className="w-full px-3 py-2.5 rounded-lg bg-[#030712] border border-slate-800 text-sm text-slate-200 outline-none" 
                    required 
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-400 mb-1.5">Location</label>
                  <input 
                    type="text" 
                    name="location" 
                    defaultValue={activeExperience?.location || ""} 
                    placeholder="Mansoura, Egypt" 
                    className="w-full px-3 py-2.5 rounded-lg bg-[#030712] border border-slate-800 text-sm text-slate-200 outline-none" 
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-400 mb-1.5">Display Order</label>
                  <input 
                    type="number" 
                    name="display_order" 
                    defaultValue={activeExperience?.display_order ?? 0} 
                    className="w-full px-3 py-2.5 rounded-lg bg-[#030712] border border-slate-800 text-sm text-slate-200 outline-none" 
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-400 mb-1.5">Start Date</label>
                  <input 
                    type="text" 
                    name="start_date" 
                    defaultValue={activeExperience?.start_date || ""} 
                    placeholder="June 2025" 
                    className="w-full px-3 py-2.5 rounded-lg bg-[#030712] border border-slate-800 text-sm text-slate-200 outline-none" 
                    required 
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-400 mb-1.5">End Date</label>
                  <input 
                    type="text" 
                    name="end_date" 
                    defaultValue={activeExperience?.end_date || ""} 
                    placeholder="December 2025" 
                    className="w-full px-3 py-2.5 rounded-lg bg-[#030712] border border-slate-800 text-sm text-slate-200 outline-none" 
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-400 mb-1.5">Is Present?</label>
                <select 
                  name="is_present" 
                  defaultValue={activeExperience?.is_present ? "true" : "false"}
                  className="w-full px-3 py-2.5 rounded-lg bg-[#030712] border border-slate-800 text-sm text-slate-200 outline-none"
                >
                  <option value="false">No, internship ended</option>
                  <option value="true">Yes, still working here</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-400 mb-1.5">Bullet Points (One per line)</label>
                <textarea 
                  name="bullet_points" 
                  rows={6} 
                  defaultValue={activeExperience?.bullet_points.join("\n") || ""} 
                  placeholder="- Built Jetpack Compose UI layout&#10;- Configured Room Database" 
                  className="w-full px-3 py-2.5 rounded-lg bg-[#030712] border border-slate-800 text-sm text-slate-200 outline-none" 
                  required 
                />
              </div>

              <div className="flex justify-end gap-3 pt-3 border-t border-slate-850">
                <button type="button" onClick={() => setExperienceModalOpen(false)} className="px-4 py-2 border border-slate-850 hover:bg-slate-800 text-white font-bold rounded-lg">Cancel</button>
                <button type="submit" className="px-5 py-2 bg-cyan-400 hover:opacity-90 text-slate-950 font-bold rounded-lg">Save Entry</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* SKILLS ADD/EDIT MODAL */}
      {skillModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-[#0b1120] border border-slate-800 rounded-2xl shadow-2xl p-6 sm:p-8 space-y-5 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-850 pb-3">
              <h4 className="text-lg font-bold text-white">{activeSkill ? "Modify" : "Add"} Skill</h4>
              <button onClick={() => setSkillModalOpen(false)} className="p-1 hover:bg-slate-850 rounded-lg"><X className="w-5 h-5 text-slate-400 hover:text-white" /></button>
            </div>

            <form onSubmit={handleSaveSkill} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-400 mb-1.5">Skill Name</label>
                <input 
                  type="text" 
                  name="name" 
                  defaultValue={activeSkill?.name || ""} 
                  placeholder="Kotlin" 
                  className="w-full px-3 py-2.5 rounded-lg bg-[#030712] border border-slate-800 text-sm text-slate-200 outline-none" 
                  required 
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-400 mb-1.5">Category</label>
                  <select 
                    name="category" 
                    defaultValue={activeSkill?.category || "Languages"}
                    className="w-full px-3 py-2.5 rounded-lg bg-[#030712] border border-slate-800 text-sm text-slate-200 outline-none"
                  >
                    <option value="Languages">Languages</option>
                    <option value="Mobile">Mobile</option>
                    <option value="Architecture">Architecture</option>
                    <option value="Networking/Data">Networking/Data</option>
                    <option value="Async">Async</option>
                    <option value="DI">DI</option>
                    <option value="Cloud">Cloud</option>
                    <option value="Tools">Tools</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-slate-400 mb-1.5">Proficiency</label>
                  <select 
                    name="proficiency" 
                    defaultValue={activeSkill?.proficiency || "Expert"}
                    className="w-full px-3 py-2.5 rounded-lg bg-[#030712] border border-slate-800 text-sm text-slate-200 outline-none"
                  >
                    <option value="Expert">Expert</option>
                    <option value="Advanced">Advanced</option>
                    <option value="Intermediate">Intermediate</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-400 mb-1.5">Icon Component Name</label>
                  <input 
                    type="text" 
                    name="icon_name" 
                    defaultValue={activeSkill?.icon_name || "SiKotlin"} 
                    placeholder="SiKotlin / FaAndroid" 
                    className="w-full px-3 py-2.5 rounded-lg bg-[#030712] border border-slate-800 text-sm text-slate-200 outline-none" 
                    required
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-400 mb-1.5">Display Order</label>
                  <input 
                    type="number" 
                    name="display_order" 
                    defaultValue={activeSkill?.display_order ?? 0} 
                    className="w-full px-3 py-2.5 rounded-lg bg-[#030712] border border-slate-800 text-sm text-slate-200 outline-none" 
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-3 border-t border-slate-850">
                <button type="button" onClick={() => setSkillModalOpen(false)} className="px-4 py-2 border border-slate-850 hover:bg-slate-800 text-white font-bold rounded-lg">Cancel</button>
                <button type="submit" className="px-5 py-2 bg-cyan-400 hover:opacity-90 text-slate-950 font-bold rounded-lg">Save Skill</button>
              </div>
            </form>
          </div>
        </div>
      )}
      </main>
    </div>
  );
}
