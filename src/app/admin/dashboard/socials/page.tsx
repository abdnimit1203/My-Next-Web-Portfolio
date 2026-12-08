"use client";

import { ResourceEditor } from "@/components/admin/ResourceEditor";
import { SOCIAL_ICONS } from "@/components/SocialIcon";

export default function SocialsPanel() {
  return (
    <ResourceEditor
      resource="socials"
      title="Social Links"
      fields={[
        { name: "platform", label: "Platform (e.g. Fiverr)", type: "text" },
        { name: "url", label: "URL", type: "text" },
        {
          name: "iconKey",
          label: "Icon",
          type: "select",
          placeholder: "Generic link icon",
          options: SOCIAL_ICONS.map(({ value, label }) => ({ value, label })),
        },
        { name: "order", label: "Order", type: "number" },
      ]}
    />
  );
}
