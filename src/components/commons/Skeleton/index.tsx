import React from 'react';

interface SkeletonProps {
  className: string;
}

export const Skeleton: React.FC<SkeletonProps> = ({ className }) => {
  return <div className={`rounded-lg bg-muted motion-safe:animate-pulse ${className}`} aria-hidden="true" />;
};
