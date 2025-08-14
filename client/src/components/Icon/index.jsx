import * as Icons from 'lucide-react';

function toPascalCase(str) {
  return str
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join('');
}

export default function Icon({
  name,
  size = 20,
  color = 'currentColor',
  style,
}) {
  const iconName = toPascalCase(name);
  const IconComponent = Icons[iconName];
  if (!IconComponent) return null;
  return (
    <IconComponent
      size={size}
      color={color}
      style={style}
    />
  );
}
