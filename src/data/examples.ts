// Local demo data, based on RubyMetric/chsrc recipes at 84e0640.
// Only setting the source requires elevated privileges for these distributions.
interface Target {
  id: string;
  name: string;
  platform?: 'linux';
  requiresRoot?: boolean;
}

export const targets: Target[] = [
  { id: 'pip', name: 'pip' },
  { id: 'npm', name: 'npm' },
  { id: 'go', name: 'Go' },
  { id: 'cargo', name: 'Cargo' },
  { id: 'ubuntu', name: 'Ubuntu', platform: 'linux', requiresRoot: true },
  { id: 'debian', name: 'Debian', platform: 'linux', requiresRoot: true },
];

export function commandsFor({id, name, requiresRoot}: Target) {
  return [
    { label: `查看 ${name} 可用的镜像站`, command: `chsrc ls ${id}` },
    {
      label: requiresRoot ? `仅限 ${name}，以管理员权限切换系统源` : `自动测速并为 ${name} 换源`,
      command: `${requiresRoot ? 'sudo ' : ''}chsrc s ${id}`,
    },
  ];
}
