-- Create projects table
CREATE TABLE IF NOT EXISTS projects (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    problem TEXT,
    solution TEXT,
    architecture TEXT,
    result TEXT,
    tech_stack TEXT[] NOT NULL DEFAULT '{}',
    cover_image TEXT,
    gallery_images TEXT[] NOT NULL DEFAULT '{}',
    github_url TEXT,
    demo_url TEXT,
    featured BOOLEAN DEFAULT false,
    display_order INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable row-level security for projects
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;

-- Create policy to allow anyone to read projects
CREATE POLICY "Allow public read-only access to projects" ON projects
    FOR SELECT USING (true);

-- Create policy to allow authenticated users (admin) to modify projects
CREATE POLICY "Allow authenticated users to perform all actions on projects" ON projects
    FOR ALL USING (auth.role() = 'authenticated');


-- Create experience table
CREATE TABLE IF NOT EXISTS experience (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    company TEXT NOT NULL,
    role TEXT NOT NULL,
    location TEXT,
    start_date TEXT NOT NULL,
    end_date TEXT DEFAULT 'Present',
    is_present BOOLEAN DEFAULT false,
    bullet_points TEXT[] NOT NULL DEFAULT '{}',
    logo_url TEXT,
    display_order INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable RLS for experience
ALTER TABLE experience ENABLE ROW LEVEL SECURITY;

-- Create policy for public read-only access to experience
CREATE POLICY "Allow public read-only access to experience" ON experience
    FOR SELECT USING (true);

-- Create policy for admin to modify experience
CREATE POLICY "Allow authenticated users to perform all actions on experience" ON experience
    FOR ALL USING (auth.role() = 'authenticated');


-- Create skills table
CREATE TABLE IF NOT EXISTS skills (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    category TEXT NOT NULL, -- 'Languages', 'Mobile', 'Architecture', 'Networking/Data', 'Async', 'DI', 'Cloud', 'Tools', 'Other'
    proficiency TEXT, -- 'Expert', 'Advanced', 'Intermediate'
    icon_name TEXT, -- Name of the react-icons or lucide icon to use
    display_order INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable RLS for skills
ALTER TABLE skills ENABLE ROW LEVEL SECURITY;

-- Create policy for public read-only access to skills
CREATE POLICY "Allow public read-only access to skills" ON skills
    FOR SELECT USING (true);

-- Create policy for admin to modify skills
CREATE POLICY "Allow authenticated users to perform all actions on skills" ON skills
    FOR ALL USING (auth.role() = 'authenticated');


-- Create messages table (contact form submissions)
CREATE TABLE IF NOT EXISTS messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    subject TEXT,
    message TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    read BOOLEAN DEFAULT false
);

-- Enable RLS for messages
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;

-- Create policy for public to insert messages
CREATE POLICY "Allow public to insert messages" ON messages
    FOR INSERT WITH CHECK (true);

-- Create policy for admin to read/write messages
CREATE POLICY "Allow authenticated users to perform all actions on messages" ON messages
    FOR ALL USING (auth.role() = 'authenticated');


-- Create settings table
CREATE TABLE IF NOT EXISTS settings (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable RLS for settings
ALTER TABLE settings ENABLE ROW LEVEL SECURITY;

-- Create policy for public read-only access to settings
CREATE POLICY "Allow public read-only access to settings" ON settings
    FOR SELECT USING (true);

-- Create policy for admin to modify settings
CREATE POLICY "Allow authenticated users to perform all actions on settings" ON settings
    FOR ALL USING (auth.role() = 'authenticated');


-- Insert initial settings
INSERT INTO settings (key, value) VALUES
('about_summary', 'Results-driven Junior Android Developer with 6 months of professional experience delivering production-grade Android applications using Kotlin, Jetpack Compose, and Clean Architecture at Harvest (via DEPI). Proven team leadership as Team Lead on a full-featured, cross-platform movie discovery app. Deep expertise in MVVM architecture, offline-first development with Room Database, reactive asynchronous pipelines (Coroutines/Flow), RESTful API integration with Retrofit, and Firebase (Auth + Firestore). Currently pursuing a B.Sc. in Computer Science at Mansoura University.'),
('profile_image_url', ''),
('cv_url', ''),
('is_available_for_hire', 'true')
ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value;
