import React from 'react';
import { notFound } from 'next/navigation';
import { CASE_STUDIES } from '../../../data/caseStudies';
import ProjectCaseStudy from './ProjectCaseStudy';

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return Object.keys(CASE_STUDIES).map((id) => ({
    id,
  }));
}

export default async function ProjectPage({ params }: PageProps) {
  const resolvedParams = await params;
  const project = CASE_STUDIES[resolvedParams.id];

  if (!project) {
    notFound();
  }

  return <ProjectCaseStudy project={project} />;
}
