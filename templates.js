// templates.js - Generates 100 CV template presets (Layouts x Colors x Fonts)

const CV_LAYOUTS = [
  { id: 'classic', label: 'Classic Header', tier: 'free' },
  { id: 'sidebar-left', label: 'Sidebar Left', tier: 'free' },
  { id: 'ats-clean', label: 'ATS Compact', tier: 'free' },
  { id: 'sidebar-right', label: 'Sidebar Right', tier: 'premium' },
  { id: 'split-banner', label: 'Split Banner', tier: 'premium' },
  { id: 'timeline', label: 'Timeline CV', tier: 'premium' },
  { id: 'editorial', label: 'Editorial Serif', tier: 'premium' },
  { id: 'minimal-grid', label: 'Minimal Grid', tier: 'premium' }
];

const CV_COLORS = [
  { id: 'navy', label: 'Navy', primary: '#0f172a', accent: '#2563eb' },
  { id: 'emerald', label: 'Emerald', primary: '#064e3b', accent: '#059669' },
  { id: 'crimson', label: 'Crimson', primary: '#450a0a', accent: '#dc2626' },
  { id: 'indigo', label: 'Indigo', primary: '#1e1b4b', accent: '#4f46e5' },
  { id: 'slate', label: 'Slate', primary: '#1e293b', accent: '#475569' },
  { id: 'teal', label: 'Teal', primary: '#134e4a', accent: '#0d9488' },
  { id: 'amber', label: 'Amber', primary: '#451a03', accent: '#d97706' },
  { id: 'burgundy', label: 'Burgundy', primary: '#4c0519', accent: '#e11d48' },
  { id: 'forest', label: 'Forest', primary: '#14532d', accent: '#16a34a' },
  { id: 'charcoal', label: 'Charcoal', primary: '#18181b', accent: '#52525b' }
];

const CV_FONTS = [
  { id: 'sans', label: 'Modern Sans', family: "'Segoe UI', Arial, sans-serif" },
  { id: 'serif', label: 'Executive Serif', family: "Georgia, 'Times New Roman', serif" },
  { id: 'clean', label: 'Clean System', family: "system-ui, -apple-system, sans-serif" }
];

function generateTemplates(count = 100) {
  const list = [];
  let index = 1;

  for (const layout of CV_LAYOUTS) {
    for (const color of CV_COLORS) {
      for (const font of CV_FONTS) {
        if (list.length >= count) break;
        const isFree = index <= 20;
        list.push({
          id: `tpl-${String(index).padStart(3, '0')}`,
          number: index,
          name: `${layout.label} · ${color.label}`,
          layout: layout.id,
          layoutLabel: layout.label,
          colorId: color.id,
          colorLabel: color.label,
          primary: color.primary,
          accent: color.accent,
          fontId: font.id,
          fontLabel: font.label,
          fontFamily: font.family,
          tier: isFree ? 'free' : 'premium'
        });
        index++;
      }
      if (list.length >= count) break;
    }
    if (list.length >= count) break;
  }

  return list;
}

window.CV_TEMPLATES = generateTemplates(100);
