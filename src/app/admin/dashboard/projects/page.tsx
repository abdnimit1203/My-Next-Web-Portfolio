"use client";

import { ResourceEditor } from "@/components/admin/ResourceEditor";
import { PROJECT_CATEGORIES } from "@/lib/projectCategories";

export default function ProjectsPanel() {
  return (
    <ResourceEditor
      resource="projects"
      title="Projects"
      fields={[
        { name: "title", label: "Title", type: "text" },
        { name: "description", label: "Description", type: "textarea" },
        { name: "category", label: "Category (filter tab on the public site)", type: "select", options: PROJECT_CATEGORIES },
        { name: "videoUrl", label: "YouTube / Demo Video URL (optional, displays first in gallery)", type: "text" },
        { name: "images", label: "Image URLs (comma-separated)", type: "list" },
        { name: "techIcons", label: "Technologies / Tech Stack Icons", type: "tech-select" },
        { name: "githubUrl", label: "GitHub URL", type: "text" },
        { name: "liveUrl", label: "Live URL", type: "text" },
        { name: "demoEmail", label: "Demo Email (optional)", type: "text" },
        { name: "demoPassword", label: "Demo Password (optional)", type: "text" },
        { name: "featured", label: "Mark as Featured Project", type: "boolean" },
        { name: "active", label: "Show on Public Website (Active Status)", type: "boolean" },
        { name: "order", label: "Display Order Priority", type: "number" },
      ]}
    />
  );
}
