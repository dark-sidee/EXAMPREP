import React from "react";
import * as Icons from "lucide-react";

interface LucideIconProps {
  name: string;
  className?: string;
}

export default function LucideIcon({ name, className }: LucideIconProps) {
  // Safe lookup in Lucide namespace
  const IconComponent = (Icons as any)[name];
  
  if (!IconComponent) {
    // Fallback icon
    return <Icons.FileText className={className} />;
  }
  
  return <IconComponent className={className} />;
}
