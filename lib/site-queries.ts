import { ref, get } from "firebase/database";
import { db } from "@/lib/firebase";
import type { Category, HeroData, Project, Skill } from "@/lib/types";

export async function getHeroData(): Promise<HeroData | null> {
  try {
    const snapshot = await get(ref(db, "hero/main_hero"));
    if (snapshot.exists()) {
      return snapshot.val() as HeroData;
    }
    return null;
  } catch (error) {
    console.error("Error fetching hero data:", error);
    return null;
  }
}

export async function getProjects(): Promise<Project[]> {
  try {
    const snapshot = await get(ref(db, "projects"));
    if (!snapshot.exists()) return [];

    const raw = snapshot.val();
    return Object.entries(raw)
      .map(([id, value]: [string, any]) => ({
        id,
        ...value,
      }))
      .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0)) as Project[];
  } catch (error) {
    console.error("Error fetching projects:", error);
    return [];
  }
}

export async function getProjectById(id: string): Promise<Project | null> {
  try {
    const snapshot = await get(ref(db, `projects/${id}`));
    if (!snapshot.exists()) return null;
    return { id, ...(snapshot.val() as Omit<Project, "id">) };
  } catch (error) {
    console.error("Error fetching project:", error);
    return null;
  }
}

export async function getSkills(): Promise<Skill[]> {
  try {
    const snapshot = await get(ref(db, "skills"));
    if (!snapshot.exists()) return [];

    const raw = snapshot.val();
    return Object.entries(raw)
      .map(([id, value]: [string, any]) => ({
        id,
        ...value,
      }))
      .sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0)) as Skill[];
  } catch (error) {
    console.error("Error fetching skills:", error);
    return [];
  }
}

export async function getCategories(): Promise<Category[]> {
  try {
    const snapshot = await get(ref(db, "categories"));
    if (!snapshot.exists()) return [];

    const raw = snapshot.val();
    return Object.entries(raw)
      .map(([id, value]: [string, any]) => ({
        id,
        ...value,
      }))
      .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0)) as Category[];
  } catch (error) {
    console.error("Error fetching categories:", error);
    return [];
  }
}
