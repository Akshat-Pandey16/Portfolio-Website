import { describe, it, expect } from 'vitest';
import {
  ALL_PROJECTS,
  EXPERIENCES,
  OPEN_SOURCE,
  PROJECTS,
  LAB_REPOS,
  CONTACT_LINKS,
  ROLE,
  TITLE,
  SITE_URL,
  RESUME_FILE,
  SKILL_GROUPS,
  projectSlug,
} from './data';

describe('experiences', () => {
  it('each entry is well-formed', () => {
    expect(EXPERIENCES.length).toBeGreaterThan(0);
    for (const e of EXPERIENCES) {
      expect(e.organization).toBeTruthy();
      expect(e.role).toBeTruthy();
      expect(e.period).toBeTruthy();
      expect(['live', 'shipped']).toContain(e.status);
      expect(e.metrics.length).toBeGreaterThan(0);
      expect(e.work.length).toBeGreaterThan(0);
      expect(e.stack.length).toBeGreaterThan(0);
      for (const w of e.work) {
        expect(w.name).toBeTruthy();
        expect(w.summary).toBeTruthy();
        expect(w.stack.length).toBeGreaterThan(0);
      }
    }
  });

  it('current role uses the official title; the positioning uses ROLE', () => {
    expect(EXPERIENCES[0]?.role).toBe(TITLE);
    expect(ROLE).toBe('Backend Engineer');
  });

  it('never repeats a claim the résumé dropped', () => {
    const text = JSON.stringify({ EXPERIENCES, SKILL_GROUPS, ALL_PROJECTS });
    for (const banned of ['200k rows', 'Kubernetes', 'K8s', 'Lambda', 'SQS', 'Data Platform Engineer']) {
      expect(text).not.toContain(banned);
    }
  });
});

describe('projects', () => {
  it('have unique titles, unique slugs and valid GitHub links', () => {
    const titles = ALL_PROJECTS.map((p) => p.title);
    expect(new Set(titles).size).toBe(titles.length);
    const slugs = ALL_PROJECTS.map(projectSlug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const p of ALL_PROJECTS) {
      expect(p.link.startsWith('https://github.com/')).toBe(true);
      expect(p.tags.length).toBeGreaterThan(0);
      expect(projectSlug(p)).toMatch(/^[a-z0-9-]+$/);
      for (const l of p.links ?? []) expect(l.href.startsWith('https://')).toBe(true);
    }
  });

  it('ALL_PROJECTS is every shelf, in order', () => {
    expect(ALL_PROJECTS).toEqual([...OPEN_SOURCE, ...PROJECTS, ...LAB_REPOS]);
  });
});

describe('config constants', () => {
  it('SITE_URL is absolute https', () => {
    expect(SITE_URL.startsWith('https://')).toBe(true);
  });

  it('resume file is a same-origin pdf', () => {
    expect(RESUME_FILE.startsWith('/')).toBe(true);
    expect(RESUME_FILE.endsWith('.pdf')).toBe(true);
  });

  it('contact links all have a label and href', () => {
    for (const l of CONTACT_LINKS) {
      expect(l.label).toBeTruthy();
      expect(l.href).toBeTruthy();
    }
  });
});
