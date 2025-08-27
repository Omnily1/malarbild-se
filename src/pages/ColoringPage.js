import React, { useState } from 'react';
import { useParams } from 'react-router-dom';

const ColoringPage = () => {
  const { id } = useParams();
  const [selectedTool, setSelectedTool] = useState('brush');
  const [brushSize, setBrushSize] = useState(10);
  const [brushOpacity, setBrushOpacity] = useState(100);
  const [selectedColor, setSelectedColor] = useState('#ff6b6b');
  const [showOutlines, setShowOutlines] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const tools = [
    { id: 'brush', name: 'Pensel', icon: '🖌️' },
    { id: 'bucket', name: 'Färghink', icon: '🨣' },
    { id: 'eyedropper', name: 'Pipett', icon: '🔍' },
    { id: 'eraser', name: 'Sudd', icon: '⚙️' }
  ];

  const basicColors = [
    '#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#ffeaa7',
    '#dda0dd', '#98d8c8', '#f7dc6f', '#bb8fce', '#85c1e9',
    '#f8c471', '#82e0aa', '#f1948a', '#85c1e9', '#d7bde2'
  ];

  const premiumColors = [
    '#ff9ff3', '#54a0ff', '#5f27cd', '#00d2d3', '#ff9f43',
    '#ff6348', '#7bed9f', '#70a1ff', '#5352ed', '#ff4757'
  ];

  return (
    <div style={{
      height: '100vh',
      display: 'flex',
      backgroundColor: '#f8fafc'
    }}>
      {/* Left Toolbar */}
      <div style={{
        width: '80px',
        backgroundColor: 'white',
        borderRight: '1px solid #e5e7eb',
        padding: '1rem 0.5rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem'
      }}>
        {tools.map(tool => (
          <button
            key={tool.id}
            onClick={() => setSelectedTool(tool.id)}
            style={{
              width: '60px',
              height: '60px',
              borderRadius: '0.5rem',
              border: selectedTool === tool.id ? '2px solid #2563eb' : '1px solid #e5e7eb',
              backgroundColor: selectedTool === tool.id ? '#eff6ff' : 'white',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.25rem'
            }}
          >
            <span style={{ fontSize: '1.5rem' }}>{tool.icon}</span>
            <span style={{ fontSize: '0.6rem', textAlign: 'center' }}>{tool.name}</span>
          </button>
        ))}

        {/* Tool Options */}
        {selectedTool === 'brush' && (
          <div style={{
            backgroundColor: '#f9fafb',
            borderRadius: '0.375rem',
            padding: '0.75rem',
            marginTop: '1rem'
          }}>
            <div style={{ marginBottom: '0.75rem' }}>
              <label style={{ fontSize: '0.75rem', fontWeight: '500' }}>Storlek</label>
              <input
                type="range"
                min="1"
                max="50"
                value={brushSize}
                onChange={(e) => setBrushSize(e.target.value)}
                style={{ width: '100%' }}
              />
              <div style={{ fontSize: '0.75rem', textAlign: 'center' }}>{brushSize}px</div>
            </div>
            <div>
              <label style={{ fontSize: '0.75rem', fontWeight: '500' }}>Opacitet</label>
              <input
                type="range"
                min="10"
                max="100"
                value={brushOpacity}
                onChange={(e) => setBrushOpacity(e.target.value)}
                style={{ width: '100%' }}
              />
              <div style={{ fontSize: '0.75rem', textAlign: 'center' }}>{brushOpacity}%</div>
            </div>
          </div>
        )}
      </div>

      {/* Main Canvas Area */}
      <div style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column'
      }}>
        {/* Top Bar */}
        <div style={{
          backgroundColor: 'white',
          borderBottom: '1px solid #e5e7eb',
          padding: '0.75rem 1rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1rem'
          }}>
            <h2 style={{
              fontSize: '1.25rem',
              fontWeight: '600',
              margin: 0
            }}>
              Målarbild #{id}
            </h2>
            
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}>
              <button
                onClick={() => setShowOutlines(!showOutlines)}
                style={{
                  backgroundColor: showOutlines ? '#2563eb' : '#f3f4f6',
                  color: showOutlines ? 'white' : '#374151',
                  padding: '0.5rem 1rem',
                  borderRadius: '0.375rem',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '0.875rem'
                }}
              >
                Konturer {showOutlines ? 'På' : 'Av'}
              </button>
            </div>
          </div>

          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}>
            <button style={actionButtonStyle}>↶ Ångra</button>
            <button style={actionButtonStyle}>↷ Gör om</button>
            <button style={actionButtonStyle}>💾 Spara</button>
            <button style={actionButtonStyle}>📥 Ladda ned</button>
            <button 
              onClick={() => setIsFullscreen(!isFullscreen)}
              style={actionButtonStyle}
            >
              {isFullscreen ? '❌' : '🔍'} Fullskärm
            </button>
          </div>
        </div>

        {/* Canvas */}
        <div style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '2rem'
        }}>
          <div style={{
            backgroundColor: 'white',
            borderRadius: '0.5rem',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
            width: '600px',
            height: '800px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: '2px solid #e5e7eb',
            cursor: 'crosshair'
          }}>
            <div style={{
              textAlign: 'center',
              color: '#6b7280'
            }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎨</div>
              <p>Interaktiv färgläggningsyta</p>
              <p style={{ fontSize: '0.875rem' }}>Välj verktyg och börja färglägg!</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Color Palette */}
      <div style={{
        width: '200px',
        backgroundColor: 'white',
        borderLeft: '1px solid #e5e7eb',
        padding: '1rem',
        overflowY: 'auto'
      }}>
        <h3 style={{
          fontSize: '1rem',
          fontWeight: '600',
          marginBottom: '1rem',
          color: '#1f2937'
        }}>
          Färgpalett
        </h3>

        {/* Selected Color */}
        <div style={{
          marginBottom: '1.5rem'
        }}>
          <label style={{ fontSize: '0.875rem', fontWeight: '500', marginBottom: '0.5rem', display: 'block' }}>
            Vald färg
          </label>
          <div style={{
            width: '100%',
            height: '40px',
            backgroundColor: selectedColor,
            borderRadius: '0.375rem',
            border: '2px solid #e5e7eb',
            marginBottom: '0.5rem'
          }} />
          <input
            type="color"
            value={selectedColor}
            onChange={(e) => setSelectedColor(e.target.value)}
            style={{
              width: '100%',
              height: '30px',
              border: 'none',
              borderRadius: '0.25rem',
              cursor: 'pointer'
            }}
          />
        </div>

        {/* Basic Colors */}
        <div style={{ marginBottom: '1.5rem' }}>
          <h4 style={{
            fontSize: '0.875rem',
            fontWeight: '600',
            marginBottom: '0.75rem',
            color: '#374151'
          }}>
            Basfärger
          </h4>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(5, 1fr)',
            gap: '0.25rem'
          }}>
            {basicColors.map(color => (
              <button
                key={color}
                onClick={() => setSelectedColor(color)}
                style={{
                  width: '25px',
                  height: '25px',
                  backgroundColor: color,
                  borderRadius: '0.25rem',
                  border: selectedColor === color ? '2px solid #1f2937' : '1px solid #e5e7eb',
                  cursor: 'pointer'
                }}
              />
            ))}
          </div>
        </div>

        {/* Premium Colors */}
        <div>
          <h4 style={{
            fontSize: '0.875rem',
            fontWeight: '600',
            marginBottom: '0.75rem',
            color: '#374151',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}>
            Premium färger 
            <span style={{
              backgroundColor: '#fbbf24',
              color: '#92400e',
              fontSize: '0.625rem',
              padding: '0.125rem 0.375rem',
              borderRadius: '0.25rem',
              fontWeight: '600'
            }}>
              PRO
            </span>
          </h4>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(5, 1fr)',
            gap: '0.25rem',
            opacity: 0.6,
            pointerEvents: 'none'
          }}>
            {premiumColors.map(color => (
              <button
                key={color}
                style={{
                  width: '25px',
                  height: '25px',
                  backgroundColor: color,
                  borderRadius: '0.25rem',
                  border: '1px solid #e5e7eb',
                  cursor: 'not-allowed'
                }}
              />
            ))}
          </div>
          <p style={{
            fontSize: '0.75rem',
            color: '#6b7280',
            marginTop: '0.5rem'
          }}>
            Uppgradera för att få tillgång till fler färger och effekter
          </p>
        </div>

        {/* Patterns & Effects (Premium) */}
        <div style={{ marginTop: '1.5rem' }}>
          <h4 style={{
            fontSize: '0.875rem',
            fontWeight: '600',
            marginBottom: '0.75rem',
            color: '#374151',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}>
            Mönster & Effekter
            <span style={{
              backgroundColor: '#fbbf24',
              color: '#92400e',
              fontSize: '0.625rem',
              padding: '0.125rem 0.375rem',
              borderRadius: '0.25rem',
              fontWeight: '600'
            }}>
              PRO
            </span>
          </h4>
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '0.5rem',
            opacity: 0.6
          }}>
            <button disabled style={patternButtonStyle}>✨ Glitter</button>
            <button disabled style={patternButtonStyle}>🌈 Gradient</button>
            <button disabled style={patternButtonStyle}>🔲 Mönster</button>
            <button disabled style={patternButtonStyle}>✨ Metallisk</button>
          </div>
        </div>
      </div>
    </div>
  );
};

const actionButtonStyle = {
  backgroundColor: '#f3f4f6',
  color: '#374151',
  padding: '0.5rem 0.75rem',
  borderRadius: '0.375rem',
  border: 'none',
  cursor: 'pointer',
  fontSize: '0.875rem',
  fontWeight: '500'
};

const patternButtonStyle = {
  backgroundColor: '#f9fafb',
  color: '#9ca3af',
  padding: '0.5rem',
  borderRadius: '0.25rem',
  border: '1px solid #e5e7eb',
  cursor: 'not-allowed',
  fontSize: '0.75rem',
  textAlign: 'left'
};

export default ColoringPage;