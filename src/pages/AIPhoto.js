import React, { useState } from 'react';

const AIPhoto = () => {
  const [uploadedFile, setUploadedFile] = useState(null);
  const [sourceType, setSourceType] = useState('foto');
  const [detailLevel, setDetailLevel] = useState('medel');
  const [lineThickness, setLineThickness] = useState('normal');
  const [style, setStyle] = useState('standard');
  const [keepBackground, setKeepBackground] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState(null);
  const [dragOver, setDragOver] = useState(false);

  const handleFileUpload = (file) => {
    if (file && (file.type === 'image/jpeg' || file.type === 'image/png')) {
      setUploadedFile(file);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    handleFileUpload(file);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = () => {
    setDragOver(false);
  };

  const handleConvert = () => {
    if (!uploadedFile) return;
    
    setIsProcessing(true);
    // Simulate processing delay
    setTimeout(() => {
      setIsProcessing(false);
      setResult({
        original: URL.createObjectURL(uploadedFile),
        converted: '/placeholder-converted.png'
      });
    }, 4000);
  };

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem 1rem' }}>
      <h1 style={{
        fontSize: '2.5rem',
        textAlign: 'center',
        marginBottom: '1rem',
        color: '#1f2937'
      }}>
        AI Foto/Ritning-till-Målarbild
      </h1>
      <p style={{
        textAlign: 'center',
        color: '#6b7280',
        marginBottom: '3rem',
        maxWidth: '600px',
        margin: '0 auto 3rem'
      }}>
        Ladda upp ett foto eller en handritad skiss så konverterar vår AI det till en målarbild.
      </p>

      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr',
        maxWidth: '800px',
        margin: '0 auto',
        gap: '2rem'
      }}>
        {/* File Upload Area */}
        <div>
          <label style={{
            display: 'block',
            fontSize: '1.125rem',
            fontWeight: '600',
            marginBottom: '1rem',
            color: '#374151'
          }}>
            Ladda upp bild
          </label>
          <div
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            style={{
              border: dragOver ? '3px dashed #2563eb' : '2px dashed #d1d5db',
              borderRadius: '0.5rem',
              padding: '3rem 2rem',
              textAlign: 'center',
              backgroundColor: dragOver ? '#eff6ff' : '#f9fafb',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
          >
            {uploadedFile ? (
              <div>
                <div style={{
                  backgroundColor: '#e5e7eb',
                  width: '200px',
                  height: '150px',
                  margin: '0 auto 1rem',
                  borderRadius: '0.375rem',
                  backgroundImage: `url(${URL.createObjectURL(uploadedFile)})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                }} />
                <p style={{ fontWeight: '500', color: '#374151' }}>
                  {uploadedFile.name}
                </p>
                <button
                  onClick={() => setUploadedFile(null)}
                  style={{
                    backgroundColor: '#ef4444',
                    color: 'white',
                    padding: '0.5rem 1rem',
                    borderRadius: '0.375rem',
                    border: 'none',
                    marginTop: '0.5rem',
                    cursor: 'pointer'
                  }}
                >
                  Ta bort
                </button>
              </div>
            ) : (
              <div>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📸</div>
                <p style={{ fontSize: '1.125rem', fontWeight: '500', marginBottom: '0.5rem' }}>
                  Dra och släpp din bild här
                </p>
                <p style={{ color: '#6b7280', marginBottom: '1rem' }}>
                  eller klicka för att välja fil
                </p>
                <input
                  type="file"
                  accept="image/jpeg,image/png"
                  onChange={(e) => handleFileUpload(e.target.files[0])}
                  style={{ display: 'none' }}
                  id="fileInput"
                />
                <label
                  htmlFor="fileInput"
                  style={{
                    backgroundColor: '#2563eb',
                    color: 'white',
                    padding: '0.75rem 1.5rem',
                    borderRadius: '0.375rem',
                    cursor: 'pointer',
                    display: 'inline-block'
                  }}
                >
                  Välj fil
                </label>
                <p style={{ fontSize: '0.875rem', color: '#6b7280', marginTop: '1rem' }}>
                  JPG eller PNG, max 10MB
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Source Type */}
        <div>
          <label style={{
            display: 'block',
            fontSize: '1.125rem',
            fontWeight: '600',
            marginBottom: '1rem',
            color: '#374151'
          }}>
            Typ av källa
          </label>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
              <input
                type="radio"
                value="foto"
                checked={sourceType === 'foto'}
                onChange={(e) => setSourceType(e.target.value)}
              />
              <span>📷 Foto</span>
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
              <input
                type="radio"
                value="ritning"
                checked={sourceType === 'ritning'}
                onChange={(e) => setSourceType(e.target.value)}
              />
              <span>✏️ Handritad skiss</span>
            </label>
          </div>
        </div>

        {/* Controls */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1rem'
        }}>
          <div>
            <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem' }}>
              Detaljnivå
            </label>
            <select
              value={detailLevel}
              onChange={(e) => setDetailLevel(e.target.value)}
              style={selectStyle}
            >
              <option value="lag">Låg</option>
              <option value="medel">Medel</option>
              <option value="hog">Hög</option>
            </select>
          </div>

          <div>
            <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem' }}>
              Linjetjocklek
            </label>
            <select
              value={lineThickness}
              onChange={(e) => setLineThickness(e.target.value)}
              style={selectStyle}
            >
              <option value="tunn">Tunn</option>
              <option value="normal">Normal</option>
              <option value="tjock">Tjock</option>
            </select>
          </div>

          <div>
            <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem' }}>
              Stil
            </label>
            <select
              value={style}
              onChange={(e) => setStyle(e.target.value)}
              style={selectStyle}
            >
              <option value="standard">Standard</option>
              <option value="manga">Manga</option>
              <option value="tjock-kontur">Tjock kontur</option>
            </select>
          </div>
        </div>

        {/* Background Option */}
        <div>
          <label style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            cursor: 'pointer',
            fontSize: '1rem',
            fontWeight: '500'
          }}>
            <input
              type="checkbox"
              checked={keepBackground}
              onChange={(e) => setKeepBackground(e.target.checked)}
            />
            Behåll bakgrund
          </label>
        </div>

        {/* Credit Info and Convert Button */}
        <div style={{
          backgroundColor: '#f8fafc',
          padding: '1.5rem',
          borderRadius: '0.5rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ fontSize: '1.5rem' }}>⭐</span>
            <span style={{ fontWeight: '500' }}>Kostnad: 2 krediter</span>
          </div>
          <button
            onClick={handleConvert}
            disabled={!uploadedFile || isProcessing}
            style={{
              backgroundColor: (!uploadedFile || isProcessing) ? '#9ca3af' : '#2563eb',
              color: 'white',
              padding: '0.75rem 2rem',
              borderRadius: '0.5rem',
              border: 'none',
              fontSize: '1rem',
              fontWeight: '600',
              cursor: (!uploadedFile || isProcessing) ? 'not-allowed' : 'pointer',
              position: 'relative'
            }}
          >
            {isProcessing ? (
              <>
                <span style={{ opacity: 0.7 }}>Konverterar...</span>
                <div style={{
                  position: 'absolute',
                  right: '1rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  width: '16px',
                  height: '16px',
                  border: '2px solid rgba(255,255,255,0.3)',
                  borderTop: '2px solid white',
                  borderRadius: '50%',
                  animation: 'spin 1s linear infinite'
                }} />
              </>
            ) : (
              'Konvertera till Målarbild'
            )}
          </button>
        </div>

        {/* Result */}
        {result && (
          <div style={{
            backgroundColor: '#f8fafc',
            padding: '2rem',
            borderRadius: '0.5rem'
          }}>
            <h3 style={{
              fontSize: '1.5rem',
              marginBottom: '1.5rem',
              color: '#1f2937',
              textAlign: 'center'
            }}>
              Konvertering klar! 🎉
            </h3>
            
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '1rem',
              marginBottom: '2rem'
            }}>
              <div>
                <h4 style={{ marginBottom: '0.5rem', textAlign: 'center' }}>Original</h4>
                <div style={{
                  backgroundColor: '#e5e7eb',
                  aspectRatio: '1',
                  borderRadius: '0.5rem',
                  backgroundImage: `url(${result.original})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                }} />
              </div>
              <div>
                <h4 style={{ marginBottom: '0.5rem', textAlign: 'center' }}>Målarbild</h4>
                <div style={{
                  backgroundColor: '#e5e7eb',
                  aspectRatio: '1',
                  borderRadius: '0.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <span style={{ color: '#6b7280' }}>Konverterad bild</span>
                </div>
              </div>
            </div>

            <div style={{
              display: 'flex',
              gap: '0.75rem',
              justifyContent: 'center',
              flexWrap: 'wrap',
              marginBottom: '1rem'
            }}>
              <button style={actionButtonStyle}>📥 Ladda ned PNG</button>
              <button style={actionButtonStyle}>📄 Ladda ned PDF</button>
              <button style={{...actionButtonStyle, backgroundColor: '#059669'}}>
                🎨 Färglägg online
              </button>
              <button style={actionButtonStyle}>💾 Spara till profil</button>
            </div>

            <div style={{ textAlign: 'center' }}>
              <button style={{
                ...actionButtonStyle,
                backgroundColor: '#7c3aed'
              }}>
                ⚙️ Finjustera inställningar (2 krediter)
              </button>
            </div>
          </div>
        )}

        {/* Tips */}
        <div style={{
          backgroundColor: '#fef3c7',
          padding: '1.5rem',
          borderRadius: '0.5rem',
          border: '1px solid #fbbf24'
        }}>
          <h3 style={{
            fontSize: '1.125rem',
            fontWeight: '600',
            marginBottom: '1rem',
            color: '#92400e'
          }}>
            💡 Tips för bästa resultat
          </h3>
          <ul style={{ margin: 0, paddingLeft: '1.5rem', color: '#92400e' }}>
            <li>Använd bilder med tydliga konturer och god kontrast</li>
            <li>För foton: välj bilder utan för mycket bakgrundsbrus</li>
            <li>För ritningar: se till att linjerna är mörka och tydliga</li>
            <li>Bilder med enkla motiv ger oftast bäst resultat</li>
          </ul>
        </div>
      </div>

      <style jsx>{`
        @keyframes spin {
          0% { transform: translateY(-50%) rotate(0deg); }
          100% { transform: translateY(-50%) rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

const selectStyle = {
  width: '100%',
  padding: '0.75rem',
  border: '2px solid #d1d5db',
  borderRadius: '0.5rem',
  fontSize: '1rem'
};

const actionButtonStyle = {
  backgroundColor: '#2563eb',
  color: 'white',
  padding: '0.5rem 1rem',
  borderRadius: '0.375rem',
  border: 'none',
  fontSize: '0.875rem',
  fontWeight: '500',
  cursor: 'pointer',
  transition: 'background-color 0.2s'
};

export default AIPhoto;