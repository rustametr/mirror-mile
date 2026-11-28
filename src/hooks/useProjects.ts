import { useState } from 'react';
import type { Project } from '../types';
const key = 'mirror-mile-projects-v1';
function loadProjects(): Project[] {
  try {
    const data = JSON.parse(localStorage.getItem(key) ?? '[]');
    return Array.isArray(data) ? data : [];
  } catch { return []; }
}
export function useProjects() {
  const [projects, setProjects] = useState<Project[]>(loadProjects);
  function save(next: Project[]) {
    localStorage.setItem(key, JSON.stringify(next));
    setProjects(next);
  }
  return { projects, add: (project: Project) => save([project, ...projects]), remove: (id: string) => save(projects.filter(p => p.id !== id)) };
}
