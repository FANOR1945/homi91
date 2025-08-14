// subsystems/LayoutSchema/tools/PanelSchemaDirectories/index.jsx
import React, { useState } from 'react';

const FileExplorer = ({ structure, onFileSelect }) => {
  const [expandedFolders, setExpandedFolders] = useState({});

  const toggleFolder = (path) => {
    setExpandedFolders(prev => ({
      ...prev,
      [path]: !prev[path]
    }));
  };

  const renderTree = (node, path = '') => {
    const currentPath = path ? `${path}/${node.name}` : node.name;

    return (
      <div key={currentPath} style={{ marginLeft: '10px' }}>
        <div
          onClick={() => {
            if (node.type === 'folder') toggleFolder(currentPath);
            else if (node.name.endsWith('.jsx')) onFileSelect(node.name);
          }}
          style={{ cursor: 'pointer', display: 'flex', alignItems: 'center' }}
        >
          {node.type === 'folder'
            ? expandedFolders[currentPath] ? '📂 ' : '📁 '
            : node.name.endsWith('.jsx') ? '📄 ' : '📝 '}
          {node.name}
        </div>
        {node.type === 'folder' && expandedFolders[currentPath] && node.children && (
          <div style={{ marginLeft: '15px' }}>
            {node.children.map(child => renderTree(child, currentPath))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div style={{ overflowY: 'auto', height: 'calc(100vh - 100px)' }}>
      {renderTree(structure)}
    </div>
  );
};

export const projectStructure = {
  name: "project",
  type: "folder",
  children: [
    {
      name: "src",
      type: "folder",
      children: [
        {
          name: "pages",
          type: "folder",
          children: [
            {
              name: "common",
              type: "folder",
              children: [
                { name: "Dashboard.jsx", type: "file" },
                { name: "Analytics.jsx", type: "file" },
                {
                  name: "auth",
                  type: "folder",
                  children: [
                    { name: "Login.jsx", type: "file" },
                    { name: "Profile.jsx", type: "file" },
                  ]
                },
                {
                  name: "Reports",
                  type: "folder",
                  children: [
                    { name: "Annual.jsx", type: "file" },
                    { name: "Monthly.jsx", type: "file" },
                  ]
                },
                {
                  name: "settings",
                  type: "folder",
                  children: [
                    { name: "index.jsx", type: "file" },
                  ]
                }
              ]
            }
          ]
        }
      ]
    }
  ]
};

export default function PanelSchemaDirectories({ onFileSelect }) {
  return (
    <div style={{ width: '300px', background: '#e9ecef', padding: '1rem', overflowY: 'auto' }}>
      <h3>🗂 Explorador de Archivos</h3>
      <FileExplorer 
        structure={projectStructure} 
        onFileSelect={onFileSelect} 
      />
    </div>
  );
}