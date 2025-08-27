import React, { useState } from 'react';
import { designSystem, componentStyles } from '../styles/designSystem';
import { PageLayout, Card, Button, Input, Grid, LoadingSpinner } from '../components/SharedComponents';
import openaiService from '../services/openaiService';

const AIText = () => {
  const [prompt, setPrompt] = useState('');
  const [selectedStyle, setSelectedStyle] = useState('klassisk');
  const [resolution, setResolution] = useState('a4');
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const styles = [
    { id: 'klassisk', name: 'Klassisk', description: 'Traditionell linjegrafik' },
    { id: 'tecknad', name: 'Tecknad', description: 'Barnvänlig tecknad stil' },
    { id: 'manga', name: 'Manga', description: 'Japansk manga stil' },
    { id: 'mandala', name: 'Mandala', description: 'Dekorativa mönster' },
    { id: 'tjocka', name: 'Tjocka linjer', description: 'Lätt för små barn' }
  ];

  const examplePrompts = [
    "En söt katt som leker med en garnboll",
    "En prinsessa i ett slott med drakar",
    "En robot som hjälper till i trädgården",
    "Undervattensäventyr med fiskar och koraller",
    "En magisk skog med älvor och enhörningar",
    "Dinosaurier som spelar fotboll"
  ];

  const handleGenerate = async () => {
    setIsGenerating(true);
    setError(null);
    setResult(null);
    
    try {
      const response = await openaiService.generateImage(prompt, selectedStyle, resolution);
      
      if (response.success) {
        setResult({
          imageUrl: response.imageUrl,
          title: 'Genererad målarbild',
          originalPrompt: response.originalPrompt,
          revisedPrompt: response.revisedPrompt,
          style: response.style,
          generatedAt: response.generatedAt
        });
      } else {
        setError(response.error || 'Ett fel uppstod vid generering');
      }
    } catch (err) {
      setError('Ett oväntat fel uppstod. Försök igen.');
      console.error('Generation error:', err);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <PageLayout
      title="✨ AI Text-till-Målarbild"
      description="Beskriv vad du vill ha som målarbild så skapar vår AI en unik linjegrafik åt dig."
    >

      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr',
        maxWidth: '800px',
        margin: '0 auto',
        gap: '2rem'
      }}>
        {/* Prompt Input */}
        <div>
          <label style={{
            display: 'block',
            fontSize: '1.125rem',
            fontWeight: '600',
            marginBottom: '0.5rem',
            color: '#374151'
          }}>
            Beskriv din målarbild
          </label>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Exempel: En söt katt som leker med en garnboll i en solig trädgård..."
            style={{
              width: '100%',
              minHeight: '120px',
              padding: '0.75rem',
              border: '2px solid #d1d5db',
              borderRadius: '0.5rem',
              fontSize: '1rem',
              resize: 'vertical',
              fontFamily: 'inherit'
            }}
          />
        </div>

        {/* Style Selector */}
        <div>
          <label style={{
            display: 'block',
            fontSize: '1.125rem',
            fontWeight: '600',
            marginBottom: '1rem',
            color: '#374151'
          }}>
            Välj stil
          </label>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
            gap: '0.75rem'
          }}>
            {styles.map(style => (
              <div
                key={style.id}
                onClick={() => setSelectedStyle(style.id)}
                style={{
                  padding: '1rem',
                  border: selectedStyle === style.id ? '2px solid #2563eb' : '2px solid #e5e7eb',
                  borderRadius: '0.5rem',
                  cursor: 'pointer',
                  textAlign: 'center',
                  backgroundColor: selectedStyle === style.id ? '#eff6ff' : 'white',
                  transition: 'all 0.2s'
                }}
              >
                <div style={{ fontWeight: '600', marginBottom: '0.25rem' }}>
                  {style.name}
                </div>
                <div style={{ fontSize: '0.875rem', color: '#6b7280' }}>
                  {style.description}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Resolution and Credits */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '1rem'
        }}>
          <div>
            <label style={{
              display: 'block',
              fontSize: '1rem',
              fontWeight: '600',
              marginBottom: '0.5rem',
              color: '#374151'
            }}>
              Upplösning
            </label>
            <select
              value={resolution}
              onChange={(e) => setResolution(e.target.value)}
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '2px solid #d1d5db',
                borderRadius: '0.5rem',
                fontSize: '1rem'
              }}
            >
              <option value="a4">A4 (210×297mm)</option>
              <option value="letter">Letter (216×279mm)</option>
              <option value="square">Kvadrat (200×200mm)</option>
            </select>
          </div>
          <div>
            <label style={{
              display: 'block',
              fontSize: '1rem',
              fontWeight: '600',
              marginBottom: '0.5rem',
              color: '#374151'
            }}>
              Kreditkostnad
            </label>
            <div style={{
              padding: '0.75rem',
              backgroundColor: '#f3f4f6',
              borderRadius: '0.5rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}>
              <span style={{ fontSize: '1.5rem' }}>⭐</span>
              <span>1 kredit</span>
            </div>
          </div>
        </div>

        {/* Generate Button */}
        <button
          onClick={handleGenerate}
          disabled={!prompt.trim() || isGenerating}
          style={{
            backgroundColor: (!prompt.trim() || isGenerating) ? '#9ca3af' : '#2563eb',
            color: 'white',
            padding: '1rem 2rem',
            borderRadius: '0.5rem',
            border: 'none',
            fontSize: '1.125rem',
            fontWeight: '600',
            cursor: (!prompt.trim() || isGenerating) ? 'not-allowed' : 'pointer',
            transition: 'background-color 0.2s',
            position: 'relative'
          }}
        >
          {isGenerating ? (
            <>
              <span style={{ opacity: 0.7 }}>Genererar...</span>
              <div style={{
                position: 'absolute',
                right: '1rem',
                top: '50%',
                transform: 'translateY(-50%)',
                width: '20px',
                height: '20px',
                border: '2px solid rgba(255,255,255,0.3)',
                borderTop: '2px solid white',
                borderRadius: '50%',
                animation: 'spin 1s linear infinite'
              }} />
            </>
          ) : (
            'Generera Målarbild'
          )}
        </button>

        {/* Error Display */}
        {error && (
          <div style={{
            backgroundColor: '#fef2f2',
            borderLeft: '4px solid #ef4444',
            padding: '1rem',
            borderRadius: '0.5rem',
            marginTop: '1rem'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}>
              <span style={{ fontSize: '1.25rem' }}>⚠️</span>
              <div>
                <h4 style={{
                  color: '#dc2626',
                  fontSize: '1rem',
                  fontWeight: '600',
                  margin: 0,
                  marginBottom: '0.25rem'
                }}>
                  Ett fel uppstod
                </h4>
                <p style={{
                  color: '#7f1d1d',
                  fontSize: '0.875rem',
                  margin: 0
                }}>
                  {error}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Result Area */}
        {result && (
          <div style={{
            backgroundColor: '#f8fafc',
            padding: '2rem',
            borderRadius: '0.5rem',
            textAlign: 'center'
          }}>
            <h3 style={{
              fontSize: '1.5rem',
              marginBottom: '1rem',
              color: '#1f2937'
            }}>
              Din målarbild är klar! 🎉
            </h3>
            <div style={{
              borderRadius: '0.5rem',
              marginBottom: '1.5rem',
              maxWidth: '400px',
              margin: '0 auto 1.5rem',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
            }}>
              <img 
                src={result.imageUrl} 
                alt="Genererad målarbild"
                style={{
                  width: '100%',
                  height: 'auto',
                  borderRadius: '0.5rem',
                  display: 'block'
                }}
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'flex';
                }}
              />
              <div style={{
                backgroundColor: '#e5e7eb',
                aspectRatio: '3/4',
                borderRadius: '0.5rem',
                display: 'none',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: '200px'
              }}>
                <span style={{ color: '#6b7280' }}>Kunde inte ladda bilden</span>
              </div>
            </div>
            <div style={{
              display: 'flex',
              gap: '0.75rem',
              justifyContent: 'center',
              flexWrap: 'wrap'
            }}>
              <button 
                onClick={() => openaiService.downloadImage(result.imageUrl, `malarbild-${Date.now()}.png`)}
                style={actionButtonStyle}
              >
                📥 Ladda ned PNG
              </button>
              <button style={actionButtonStyle}>📄 Ladda ned PDF</button>
              <button style={{...actionButtonStyle, backgroundColor: '#059669'}}>
                🎨 Färglägg online
              </button>
              <button 
                onClick={() => openaiService.saveToProfile(result)}
                style={actionButtonStyle}
              >
                💾 Spara till profil
              </button>
            </div>
            <button style={{
              ...actionButtonStyle,
              backgroundColor: '#7c3aed',
              marginTop: '1rem'
            }}>
              ✨ Skapa 4 varianter (4 krediter)
            </button>
          </div>
        )}

        {/* Example Prompts */}
        <div>
          <h3 style={{
            fontSize: '1.25rem',
            fontWeight: '600',
            marginBottom: '1rem',
            color: '#374151'
          }}>
            Exempel att testa
          </h3>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '0.5rem'
          }}>
            {examplePrompts.map((example, index) => (
              <button
                key={index}
                onClick={() => setPrompt(example)}
                style={{
                  padding: '0.75rem',
                  backgroundColor: '#f3f4f6',
                  border: '1px solid #d1d5db',
                  borderRadius: '0.375rem',
                  cursor: 'pointer',
                  fontSize: '0.875rem',
                  textAlign: 'left',
                  transition: 'background-color 0.2s'
                }}
                onMouseOver={(e) => e.target.style.backgroundColor = '#e5e7eb'}
                onMouseOut={(e) => e.target.style.backgroundColor = '#f3f4f6'}
              >
                "{example}"
              </button>
            ))}
          </div>
        </div>
      </div>
    </PageLayout>
  );
};

const actionButtonStyle = {
  ...componentStyles.button.primary,
  fontSize: designSystem.typography.fontSize.xs,
  padding: `${designSystem.spacing.xs} ${designSystem.spacing.md}`
};

export default AIText;