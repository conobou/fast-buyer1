import React from 'react';
import * as Lucide from 'lucide-react';

export default function DynamicIcon({ name, size = 22, strokeWidth = 2, className = '', style = {} }) {
  // Map common platform / fallback names
  let normalizedName = name;
  if (name === 'Facebook') normalizedName = 'Facebook';
  if (name === 'Twitter') normalizedName = 'Twitter';
  if (name === 'Instagram') normalizedName = 'Instagram';
  if (name === 'Linkedin') normalizedName = 'Linkedin';

  const IconComponent = Lucide[normalizedName] || Lucide.HelpCircle;

  return <IconComponent size={size} strokeWidth={strokeWidth} className={className} style={style} />;
}
