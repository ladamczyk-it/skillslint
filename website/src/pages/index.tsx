import type { ReactNode } from 'react';

import Head from '@docusaurus/Head';
import { HomePage } from '@internal/docusaurus-theme/HomePage';

import { SkillAnimation } from '../components/SkillAnimation';

const TITLE = 'Skillslint: Agent Skill Linter for SKILL.md & CI';

const DESCRIPTION =
  'Lint Agent Skills (SKILL.md) for Claude Code and other AI agents: textlint prose checks, 0–100 quality scores, and CI floors that fail on weak skills.';

const FEATURES = [
  {
    title: 'Two checks, one run',
    description:
      'textlint catches misspellings and weak prose while agent-skills-cli scores structure, clarity, specificity and advanced use, in a single command.',
  },
  {
    title: 'Thresholds you set',
    description:
      'Hold every skill to an overall floor or to per-category floors; anything below exits 1, so CI fails before a weak skill ships.',
  },
  {
    title: 'Built for CI and AI agents',
    description:
      'Run it in CI, after an agent writes a skill, or inside qoq; call lint() to get per-skill scores back as structured results.',
  },
];

const OPENER =
  'Agent Skills are prompts your agents run unattended, so a vague or misspelled SKILL.md fails silently. Lint prose with textlint and score structure, clarity and specificity, locally and in CI.';

const Home = (): ReactNode => (
  <HomePage
    features={FEATURES}
    heading="Skillslint: lint and score Agent Skills"
    install="npm install --save-dev @ladamczyk/skillslint"
    opener={OPENER}
  >
    <Head>
      <title>{TITLE}</title>
      <meta content={DESCRIPTION} name="description" />
      <meta content={TITLE} property="og:title" />
      <meta content={DESCRIPTION} property="og:description" />
    </Head>
    <SkillAnimation />
  </HomePage>
);

export default Home;
