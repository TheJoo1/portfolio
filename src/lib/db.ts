import { supabase, isSupabaseConfigured } from './supabase';
import { 
  INITIAL_PROJECTS, 
  INITIAL_EXPERIENCE, 
  INITIAL_SKILLS, 
  INITIAL_EDUCATION, 
  Project, 
  Experience, 
  Skill, 
  Education 
} from './mockData';

// DB response wrappers
export async function getProjects(): Promise<Project[]> {
  if (!isSupabaseConfigured) {
    return INITIAL_PROJECTS.sort((a, b) => a.display_order - b.display_order);
  }

  try {
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .order('display_order', { ascending: true });

    if (error) throw error;
    if (!data || data.length === 0) {
      return INITIAL_PROJECTS;
    }
    return data as Project[];
  } catch (err) {
    console.warn("Supabase projects query failed, falling back to mock data:", err);
    return INITIAL_PROJECTS;
  }
}

export async function getExperience(): Promise<Experience[]> {
  if (!isSupabaseConfigured) {
    return INITIAL_EXPERIENCE.sort((a, b) => a.display_order - b.display_order);
  }

  try {
    const { data, error } = await supabase
      .from('experience')
      .select('*')
      .order('display_order', { ascending: true });

    if (error) throw error;
    if (!data || data.length === 0) {
      return INITIAL_EXPERIENCE;
    }
    return data as Experience[];
  } catch (err) {
    console.warn("Supabase experience query failed, falling back to mock data:", err);
    return INITIAL_EXPERIENCE;
  }
}

export async function getSkills(): Promise<Skill[]> {
  if (!isSupabaseConfigured) {
    return INITIAL_SKILLS.sort((a, b) => a.display_order - b.display_order);
  }

  try {
    const { data, error } = await supabase
      .from('skills')
      .select('*')
      .order('display_order', { ascending: true });

    if (error) throw error;
    if (!data || data.length === 0) {
      return INITIAL_SKILLS;
    }
    return data as Skill[];
  } catch (err) {
    console.warn("Supabase skills query failed, falling back to mock data:", err);
    return INITIAL_SKILLS;
  }
}

export async function getEducation(): Promise<Education[]> {
  // Education is static or read from mock data by default.
  // We can let it fallback to INITIAL_EDUCATION.
  return INITIAL_EDUCATION;
}

export interface SettingsData {
  about_summary: string;
  profile_image_url: string;
  cv_url: string;
  is_available_for_hire: boolean;
}

export async function getSettings(): Promise<SettingsData> {
  const defaultSettings: SettingsData = {
    about_summary: "I'm a Junior Android Developer who builds production-grade mobile software with a strong emphasis on clean code, scalable architecture, and real business impact. At Harvest (via DEPI), I led a team to deliver a fully offline-first Movie Discovery application — engineering its Clean Architecture foundation, Room/kapt database layer, Retrofit networking, and Firebase cloud sync from the ground up.\n\nBeyond engineering, I co-founded and operated an e-commerce brand — managing digital marketing, supplier logistics, and conversion funnels. That experience gave me something most developers lack: a direct understanding of how software quality and UX decisions translate into revenue and user retention.\n\nI'm currently deepening my CS fundamentals at Mansoura University's Faculty of Computers and Information (Class of 2028), with a particular interest in Algorithms and Data Structures. Outside of Android work, I explore Python scripting and Blender 3D — because curiosity about the full creative and computational stack makes me a better engineer.",
    profile_image_url: '/images/avatar.png',
    cv_url: '',
    is_available_for_hire: true
  };

  if (!isSupabaseConfigured) {
    return defaultSettings;
  }

  try {
    const { data, error } = await supabase
      .from('settings')
      .select('*');

    if (error) throw error;
    if (!data || data.length === 0) {
      return defaultSettings;
    }

    const settingsMap: Record<string, string> = {};
    data.forEach(item => {
      settingsMap[item.key] = item.value;
    });

    return {
      about_summary: settingsMap['about_summary'] ?? defaultSettings.about_summary,
      profile_image_url: settingsMap['profile_image_url'] || defaultSettings.profile_image_url,
      cv_url: settingsMap['cv_url'] || defaultSettings.cv_url,
      is_available_for_hire: settingsMap['is_available_for_hire'] === 'true'
    };
  } catch (err) {
    console.warn("Supabase settings query failed, falling back to mock settings:", err);
    return defaultSettings;
  }
}

export async function sendMessage(name: string, email: string, subject: string, message: string): Promise<boolean> {
  if (!isSupabaseConfigured) {
    console.log("Mock sending message:", { name, email, subject, message });
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));
    return true;
  }

  try {
    const { error } = await supabase
      .from('messages')
      .insert([{ name, email, subject, message }]);

    if (error) throw error;
    return true;
  } catch (err) {
    console.error("Failed to send message to Supabase:", err);
    return false;
  }
}

// Admin message utilities
export async function getMessages(): Promise<any[]> {
  if (!isSupabaseConfigured) {
    // Return sample messages for testing the admin panel offline
    return [
      {
        id: "mock-msg-1",
        name: "John Doe",
        email: "john.doe@example.com",
        subject: "Opportunity at Google",
        message: "Hi Youssef, I saw your movie discovery app code and was really impressed. Are you open for a quick chat about opportunities on our Android team?",
        created_at: new Date(Date.now() - 3600000 * 2).toISOString(),
        read: false
      },
      {
        id: "mock-msg-2",
        name: "Sarah Smith",
        email: "sarah@startup.io",
        subject: "Freelance App project",
        message: "Looking to build a Jetpack Compose MVP for our food delivery startup. We need someone who knows Room, Clean Architecture and Retrofit. Let me know your availability.",
        created_at: new Date(Date.now() - 3600000 * 24).toISOString(),
        read: true
      }
    ];
  }

  const { data, error } = await supabase
    .from('messages')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data || [];
}

export async function markMessageAsRead(id: string, read: boolean = true): Promise<boolean> {
  if (!isSupabaseConfigured) return true;
  const { error } = await supabase
    .from('messages')
    .update({ read })
    .eq('id', id);

  if (error) throw error;
  return true;
}

export async function deleteMessage(id: string): Promise<boolean> {
  if (!isSupabaseConfigured) return true;
  const { error } = await supabase
    .from('messages')
    .delete()
    .eq('id', id);

  if (error) throw error;
  return true;
}
