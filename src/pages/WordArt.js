import React, { useState } from 'react';

const WordArt = () => {
  const [text, setText] = useState('');
  const [selectedStyle, setSelectedStyle] = useState('block');
  const [selectedDecor, setSelectedDecor] = useState('none');
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState(null);

  const styles = [
    {
      id: 'block',
      name: 'Block',
      description: 'Kraftfulla blockbokstäver',
      preview: '🔲'
    },
    {
      id: 'graffiti',
      name: 'Graffiti',
      description: 'Coola graffitibokstäver',
      preview: '🎨'
    },
    {
      id: 'blommor',
      name: 'Blommor',
      description: 'Bokstäver med blommönster',
      preview: '🌸'
    },
    {
      id: 'alfabet',
      name: 'Alfabet-ark',
      description: 'Utbildningsfokuserat',
      preview: '📚'
    },
    {
      id: 'bubbla',
      name: 'Bubbelbokstäver',
      description: 'Runda mjuka former',
      preview: '🫧'
    },
    {
      id: 'djur',
      name: 'Djurform',
      description: 'Bokstäver formade som djur',
      preview: '🐱'
    }
  ];

  const decorOptions = [
    { id: 'none', name: 'Ingen dekor', icon: '✨' },
    { id: 'ramar', name: 'Dekorativa ramar', icon: '🖼️' },
    { id: 'hjärtan', name: 'Hjärtan', icon: '💕' },
    { id: 'stjärnor', name: 'Stjärnor', icon: '⭐' },
    { id: 'blommor-decor', name: 'Små blommor', icon: '🌺' },
    { id: 'prickar', name: 'Prickar & mönster', icon: '🔵' }
  ];

  const exampleWords = [
    'ANNA', 'ERIK', 'MAJA', 'OSCAR',
    'MAMMA', 'PAPPA', 'FAMILJ',
    'KÄRLEK', 'VÄN', 'LYCKA',
    'FOTBOLL', 'PRINSESSA', 'LEJON'
  ];

  const handleGenerate = () => {
    if (!text.trim()) return;
    
    setIsGenerating(true);
    // Simulate generation delay
    setTimeout(() => {
      setIsGenerating(false);
      setResult({
        word: text.toUpperCase(),
        style: selectedStyle,
        decor: selectedDecor
      });
    }, 2500);
  };

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '2rem 1rem' }}>
      <h1 style={{
        fontSize: '2.5rem',
        textAlign: 'center',
        marginBottom: '1rem',
        color: '#1f2937'
      }}>
        Namn/Ord-generator
      </h1>
      <p style={{
        textAlign: 'center',
        color: '#6b7280',
        marginBottom: '3rem',
        maxWidth: '600px',
        margin: '0 auto 3rem'
      }}>
        Förvandla namn och ord till vackra dekorativa målarbilder. Perfekt för personliga presenter!
      </p>

      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr',
        maxWidth: '700px',
        margin: '0 auto',
        gap: '2rem'
      }}>
        {/* Text Input */}
        <div>
          <label style={{
            display: 'block',
            fontSize: '1.125rem',
            fontWeight: '600',
            marginBottom: '0.5rem',
            color: '#374151'
          }}>
            Skriv ditt ord eller namn
          </label>
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value.slice(0, 30))}
            placeholder="Exempel: ANNA, KÄRLEK, FOTBOLL..."
            style={{
              width: '100%',
              padding: '0.75rem',
              border: '2px solid #d1d5db',
              borderRadius: '0.5rem',
              fontSize: '1.125rem',
              textAlign: 'center',
              fontWeight: 'bold',
              textTransform: 'uppercase'
            }}
          />
          <p style={{
            fontSize: '0.875rem',
            color: '#6b7280',
            marginTop: '0.5rem',
            textAlign: 'center'
          }}>
            Max 30 tecken • {text.length}/30
          </p>
        </div>

        {/* Style Selection */}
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
            gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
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
                <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>
                  {style.preview}
                </div>
                <div style={{ fontWeight: '600', fontSize: '0.875rem', marginBottom: '0.25rem' }}>
                  {style.name}
                </div>
                <div style={{ fontSize: '0.75rem', color: '#6b7280' }}>
                  {style.description}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Decoration Options */}
        <div>
          <label style={{
            display: 'block',
            fontSize: '1.125rem',
            fontWeight: '600',
            marginBottom: '1rem',
            color: '#374151'
          }}>
            Dekor-tillägg (valfritt)
          </label>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
            gap: '0.5rem'
          }}>
            {decorOptions.map(decor => (
              <div
                key={decor.id}
                onClick={() => setSelectedDecor(decor.id)}
                style={{
                  padding: '0.75rem',
                  border: selectedDecor === decor.id ? '2px solid #2563eb' : '2px solid #e5e7eb',
                  borderRadius: '0.375rem',
                  cursor: 'pointer',
                  textAlign: 'center',
                  backgroundColor: selectedDecor === decor.id ? '#eff6ff' : 'white',
                  transition: 'all 0.2s'
                }}
              >
                <div style={{ fontSize: '1.25rem', marginBottom: '0.25rem' }}>
                  {decor.icon}
                </div>
                <div style={{ fontSize: '0.75rem', fontWeight: '500' }}>
                  {decor.name}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Credit Info and Generate Button */}
        <div style={{
          backgroundColor: '#f8fafc',
          padding: '1.5rem',
          borderRadius: '0.5rem',
          textAlign: 'center'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.5rem',
            marginBottom: '1rem'
          }}>
            <span style={{ fontSize: '1.5rem' }}>⭐</span>
            <span style={{ fontWeight: '500' }}>Kostnad: 1 kredit</span>
          </div>
          
          <button
            onClick={handleGenerate}
            disabled={!text.trim() || isGenerating}
            style={{
              backgroundColor: (!text.trim() || isGenerating) ? '#9ca3af' : '#2563eb',
              color: 'white',
              padding: '1rem 2rem',
              borderRadius: '0.5rem',
              border: 'none',
              fontSize: '1.125rem',
              fontWeight: '600',
              cursor: (!text.trim() || isGenerating) ? 'not-allowed' : 'pointer',
              transition: 'background-color 0.2s',
              position: 'relative',
              minWidth: '200px'
            }}
          >
            {isGenerating ? (
              <>
                <span style={{ opacity: 0.7 }}>Skapar...</span>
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
              'Generera Ordkonst'
            )}
          </button>
        </div>

        {/* Result */}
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
              Din ordkonst är klar! 🎨
            </h3>
            
            <div style={{
              backgroundColor: 'white',
              border: '2px solid #e5e7eb',
              borderRadius: '0.5rem',
              padding: '2rem',
              marginBottom: '1.5rem',
              minHeight: '200px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexDirection: 'column'
            }}>
              <div style={{
                fontSize: '3rem',
                fontWeight: 'bold',
                color: '#374151',
                marginBottom: '1rem',
                letterSpacing: '0.1em'
              }}>
                {result.word}
              </div>
              <div style={{
                fontSize: '0.875rem',
                color: '#6b7280'
              }}>
                Stil: {styles.find(s => s.id === result.style)?.name} • 
                Dekor: {decorOptions.find(d => d.id === result.decor)?.name}
              </div>
            </div>

            <div style={{
              display: 'flex',
              gap: '0.75rem',
              justifyContent: 'center',
              flexWrap: 'wrap'
            }}>
              <button style={actionButtonStyle}>📥 Ladda ned PNG</button>
              <button style={actionButtonStyle}>📄 Ladda ned PDF</button>
              <button style={{...actionButtonStyle, backgroundColor: '#059669'}}>
                🎨 Färglägg online
              </button>
              <button style={actionButtonStyle}>💾 Spara till profil</button>
            </div>
          </div>
        )}

        {/* Example Words */}
        <div>
          <h3 style={{
            fontSize: '1.125rem',
            fontWeight: '600',
            marginBottom: '1rem',
            color: '#374151',
            textAlign: 'center'
          }}>
            Populära ord att testa
          </h3>
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.5rem',
            justifyContent: 'center'
          }}>
            {exampleWords.map((word, index) => (
              <button
                key={index}
                onClick={() => setText(word)}
                style={{
                  padding: '0.5rem 1rem',
                  backgroundColor: '#f3f4f6',
                  border: '1px solid #d1d5db',
                  borderRadius: '1.5rem',
                  cursor: 'pointer',
                  fontSize: '0.875rem',
                  fontWeight: '500',
                  transition: 'all 0.2s'
                }}
                onMouseOver={(e) => {
                  e.target.style.backgroundColor = '#e5e7eb';
                  e.target.style.borderColor = '#9ca3af';
                }}
                onMouseOut={(e) => {
                  e.target.style.backgroundColor = '#f3f4f6';
                  e.target.style.borderColor = '#d1d5db';
                }}
              >
                {word}
              </button>
            ))}
          </div>
        </div>

        {/* Tips */}
        <div style={{
          backgroundColor: '#fef3c7',
          padding: '1.5rem',
          borderRadius: '0.5rem',
          border: '1px solid #fbbf24'
        }}>
          <h3 style={{
            fontSize: '1rem',
            fontWeight: '600',
            marginBottom: '0.75rem',
            color: '#92400e'
          }}>
            💡 Tips för bästa resultat
          </h3>
          <ul style={{ margin: 0, paddingLeft: '1.5rem', color: '#92400e', fontSize: '0.875rem' }}>
            <li>Kortare ord (3-8 bokstäver) ger ofta vackrare resultat</li>
            <li>Testa olika stilar för att hitta den som passar bäst</li>
            <li>Dekor-tillägg gör orden mer personliga och roliga att färglägga</li>
            <li>Perfekt för att skapa personliga presenter och kort</li>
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

export default WordArt;