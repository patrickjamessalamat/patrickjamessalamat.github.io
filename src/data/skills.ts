export interface SkillGroup {
  category: string;
  items: string[];
}

// Ordered so the large groups fill the first grid row and the small
// ones share the second (see src/pages/stacks.astro).
export const skills: SkillGroup[] = [
  {
    category: 'Frontend & Mobile',
    items: [
      'JavaScript',
      'TypeScript',
      'React',
      'React Native',
      'Expo',
      'Flutter',
      'SwiftUI',
      'Electron',
      'Vue.js',
      'Tailwind CSS',
      'Kendo UI',
      'Knockout.js',
      'Vanilla JS',
      'SCSS',
      'Vite',
      'Webpack',
      'ESLint',
      'Prettier',
    ],
  },
  {
    category: 'Backend',
    items: [
      'MS SQL',
      'PostgreSQL',
      'MySQL',
      'SQLite',
      'Redis',
      'C#',
      'ASP.NET Core',
      'NHibernate',
      'Entity Framework Core',
      'VB.NET',
      'VB6',
      'Java',
      'PHP',
      'Laravel',
      'Node.js',
      'REST',
    ],
  },
  {
    category: 'Developer Tools',
    items: [
      'Git',
      'GitHub',
      'GitLab',
      'Bitbucket',
      'VS Code',
      'Visual Studio',
      'Enterprise Architect',
      'Teams',
      'JIRA',
      'Figma',
      'Postman',      
    ],
  },
  {
    category: 'AI Engineering',
    items: ['Claude Code', 'Codex', 'GitHub Copilot', 'OpenAI', 'Anthropic', 'Claude Agent SDK', 'MCP'],
  },
  {
    category: 'DevOps & Cloud',
    items: ['Azure', 'GitHub Actions', 'Docker'],
  },
  {
    category: 'CMS',
    items: ['Umbraco', 'Orchard Core', 'WordPress'],
  },
];
