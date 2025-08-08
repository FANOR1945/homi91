import React, { useState } from 'react';

export default function MenuItem({ route, level = 0, activePath, setActivePath }) {
  const [open, setOpen] = useState(false);
  const hasSubroutes = route.subroutes && route.subroutes.length > 0;

  const toggleOpen = () => {
    if (hasSubroutes) setOpen(!open);
    else setActivePath(route.path);
  };

  return (
    <div style={{ paddingLeft: level * 20 }}>
      <div
        onClick={toggleOpen}
        style={{
          padding: '10px 15px',
          cursor: 'pointer',
          backgroundColor: activePath === route.path ? '#2980b9' : '#34495e',
          color: 'white',
          borderRadius: 4,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          userSelect: 'none',
          fontWeight: activePath === route.path ? 'bold' : 'normal',
        }}
      >
        <span>{route.title}</span>
        {hasSubroutes && <span style={{ fontSize: 12 }}>{open ? '▼' : '▶'}</span>}
      </div>

      {hasSubroutes && open && (
        <div>
          {route.subroutes.map(sub => (
            <MenuItem
              key={sub.path}
              route={sub}
              level={level + 1}
              activePath={activePath}
              setActivePath={setActivePath}
            />
          ))}
        </div>
      )}
    </div>
  );
}
