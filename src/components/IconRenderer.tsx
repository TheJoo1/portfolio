import React from 'react';
import * as FaIcons from 'react-icons/fa';
import * as SiIcons from 'react-icons/si';
import * as DiIcons from 'react-icons/di';
import * as MdIcons from 'react-icons/md';
import * as TbIcons from 'react-icons/tb';
import * as VscIcons from 'react-icons/vsc';

interface IconRendererProps {
  name: string;
  className?: string;
}

export default function IconRenderer({ name, className }: IconRendererProps) {
  // Resolve FontAwesome icons
  if (name.startsWith('Fa') && (FaIcons as any)[name]) {
    const Icon = (FaIcons as any)[name];
    return <Icon className={className} />;
  }
  
  // Resolve SimpleIcons
  if (name.startsWith('Si') && (SiIcons as any)[name]) {
    const Icon = (SiIcons as any)[name];
    return <Icon className={className} />;
  }
  
  // Resolve DevIcons
  if (name.startsWith('Di') && (DiIcons as any)[name]) {
    const Icon = (DiIcons as any)[name];
    return <Icon className={className} />;
  }
  
  // Resolve Material Design icons
  if (name.startsWith('Md') && (MdIcons as any)[name]) {
    const Icon = (MdIcons as any)[name];
    return <Icon className={className} />;
  }
  
  // Resolve Tabler icons
  if (name.startsWith('Tb') && (TbIcons as any)[name]) {
    const Icon = (TbIcons as any)[name];
    return <Icon className={className} />;
  }
  
  // Resolve VS Code icons
  if (name.startsWith('Vsc') && (VscIcons as any)[name]) {
    const Icon = (VscIcons as any)[name];
    return <Icon className={className} />;
  }

  // Generic fallback if not matched
  const Fallback = FaIcons.FaAndroid;
  return <Fallback className={className} />;
}
