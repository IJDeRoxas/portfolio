import {
  siAngular,
  siBootstrap,
  siDocker,
  siDotnet,
  siElixir,
  siGithubactions,
  siGit,
  siGooglechrome,
  siJavascript,
  siNestjs,
  siNodedotjs,
  siPhoenixframework,
  siPostgresql,
  siTailwindcss,
  siTypescript,
  siWebassembly,
} from 'simple-icons';

export interface TechBubbleIcon {
  readonly id: string;
  readonly name: string;
  readonly path: string;
  readonly hex: string;
}

const RAW_ICONS = [
  { id: 'angular', icon: siAngular },
  { id: 'typescript', icon: siTypescript },
  { id: 'elixir', icon: siElixir },
  { id: 'phoenix', icon: siPhoenixframework },
  { id: 'nestjs', icon: siNestjs },
  { id: 'dotnet', icon: siDotnet },
  { id: 'postgresql', icon: siPostgresql },
  { id: 'tailwindcss', icon: siTailwindcss },
  { id: 'bootstrap', icon: siBootstrap },
  { id: 'javascript', icon: siJavascript },
  { id: 'webassembly', icon: siWebassembly },
  { id: 'googlechrome', icon: siGooglechrome },
  { id: 'nodedotjs', icon: siNodedotjs },
  { id: 'git', icon: siGit },
  { id: 'githubactions', icon: siGithubactions },
  { id: 'docker', icon: siDocker },
] as const;

export const TECH_BUBBLES: readonly TechBubbleIcon[] = RAW_ICONS.map(({ id, icon }) => ({
  id,
  name: icon.title,
  path: icon.path,
  hex: icon.hex,
}));
