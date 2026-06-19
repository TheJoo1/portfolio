import React from "react";
import PortfolioContainer from "@/components/PortfolioContainer";
import { getProjects, getExperience, getSkills, getEducation, getSettings } from "@/lib/db";

// Force dynamic rendering to fetch fresh data if Supabase is connected
export const revalidate = 0;

export default async function Home() {
  // Parallel server-side fetches
  const [projects, experience, skills, education, settings] = await Promise.all([
    getProjects(),
    getExperience(),
    getSkills(),
    getEducation(),
    getSettings(),
  ]);

  return (
    <PortfolioContainer
      initialProjects={projects}
      initialExperience={experience}
      initialSkills={skills}
      initialEducation={education}
      settings={settings}
    />
  );
}
