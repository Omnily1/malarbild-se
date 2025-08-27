import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Directory = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');
  const [sortBy, setSortBy] = useState('latest');

  const categories = [
    { id: 'all', name: 'Alla kategorier' },
    { id: 'animals', name: 'Djur', count: 45 },
    { id: 'nature', name: 'Natur', count: 32 },
    { id: 'vehicles', name: 'Fordon', count: 28 },
    { id: 'fantasy', name: 'Fantasy', count: 38 },
    { id: 'sports', name: 'Sport', count: 22 },
    { id: 'food', name: 'Mat', count: 18 },
    { id: 'holidays', name: 'Högtider', count: 25 },
    { id: 'educational', name: 'Utbildning', count: 34 }
  ];

  const difficulties = [
    { id: 'all', name: 'Alla svårigheter' },
    { id: 'kids', name: 'Barn (3-6 år)', icon: '👶' },
    { id: 'teens', name: 'Ungdom (7-12 år)', icon: '🧒' },
    { id: 'adults', name: 'Vuxen (13+ år)', icon: '👩' }
  ];

  // Mock data for coloring pages
  const coloringPages = Array.from({length: 24}, (_, i) => ({
    id: i + 1,
    title: `Målarbild ${i + 1}`,
    category: categories[Math.floor(Math.random() * (categories.length - 1)) + 1].id,
    difficulty: difficulties[Math.floor(Math.random() * (difficulties.length - 1)) + 1].id,
    isPremium: Math.random() > 0.6,
    tags: ['söt', 'enkel', 'rolig'][Math.floor(Math.random() * 3)],
    thumbnail: `/placeholder-${i + 1}.png`
  }));

  const filteredPages = coloringPages.filter(page => {
    const matchesSearch = page.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || page.category === selectedCategory;
    const matchesDifficulty = selectedDifficulty === 'all' || page.difficulty === selectedDifficulty;
    return matchesSearch && matchesCategory && matchesDifficulty;
  });

  return (
    <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '2rem 1rem' }}>
      <h1 style={{
        fontSize: '2.5rem',
        textAlign: 'center',
        marginBottom: '1rem',
        color: '#1f2937'
      }}>
        Katalog
      </h1>
      <p style={{
        textAlign: 'center',
        color: '#6b7280',
        marginBottom: '3rem',
        maxWidth: '600px',
        margin: '0 auto 3rem'
      }}>
        Bläddra bland vårt stora utbud av målarbilder. Hitta något för alla åldrar!
      </p>

      {/* Filters */}
      <div style={{
        backgroundColor: '#f8fafc',
        padding: '2rem',
        borderRadius: '0.5rem',
        marginBottom: '2rem'
      }}>
        {/* Search */}
        <div style={{ marginBottom: '1.5rem' }}>
          <input
            type="text"
            placeholder="Sök målarbilder..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              width: '100%',
              padding: '0.75rem',
              border: '2px solid #d1d5db',
              borderRadius: '0.5rem',
              fontSize: '1rem'
            }}
          />
        </div>

        {/* Filter Controls */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1rem'
        }}>
          {/* Category Filter */}
          <div>
            <label style={{
              display: 'block',
              fontWeight: '600',
              marginBottom: '0.5rem',
              color: '#374151'
            }}>
              Kategori
            </label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              style={selectStyle}
            >
              {categories.map(category => (
                <option key={category.id} value={category.id}>
                  {category.name} {category.count && `(${category.count})`}
                </option>
              ))}
            </select>
          </div>

          {/* Difficulty Filter */}
          <div>
            <label style={{
              display: 'block',
              fontWeight: '600',
              marginBottom: '0.5rem',
              color: '#374151'
            }}>
              Svårighetsgrad
            </label>
            <select
              value={selectedDifficulty}
              onChange={(e) => setSelectedDifficulty(e.target.value)}
              style={selectStyle}
            >
              {difficulties.map(difficulty => (
                <option key={difficulty.id} value={difficulty.id}>
                  {difficulty.icon && `${difficulty.icon} `}{difficulty.name}
                </option>
              ))}
            </select>
          </div>

          {/* Sort */}
          <div>
            <label style={{
              display: 'block',
              fontWeight: '600',
              marginBottom: '0.5rem',
              color: '#374151'
            }}>
              Sortering
            </label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              style={selectStyle}
            >
              <option value="latest">Senaste</option>
              <option value="popular">Mest populära</option>
              <option value="name">Alfabetisk</option>
            </select>
          </div>
        </div>

        {/* Active Filters */}
        {(searchTerm || selectedCategory !== 'all' || selectedDifficulty !== 'all') && (
          <div style={{ marginTop: '1rem' }}>
            <span style={{ fontWeight: '500', marginRight: '0.5rem' }}>Aktiva filter:</span>
            {searchTerm && (
              <span style={filterTagStyle}>
                Sökning: "{searchTerm}"
                <button 
                  onClick={() => setSearchTerm('')}
                  style={{ marginLeft: '0.5rem', background: 'none', border: 'none', cursor: 'pointer' }}
                >
                  ×
                </button>
              </span>
            )}
            {selectedCategory !== 'all' && (
              <span style={filterTagStyle}>
                {categories.find(c => c.id === selectedCategory)?.name}
                <button 
                  onClick={() => setSelectedCategory('all')}
                  style={{ marginLeft: '0.5rem', background: 'none', border: 'none', cursor: 'pointer' }}
                >
                  ×
                </button>
              </span>
            )}
            {selectedDifficulty !== 'all' && (
              <span style={filterTagStyle}>
                {difficulties.find(d => d.id === selectedDifficulty)?.name}
                <button 
                  onClick={() => setSelectedDifficulty('all')}
                  style={{ marginLeft: '0.5rem', background: 'none', border: 'none', cursor: 'pointer' }}
                >
                  ×
                </button>
              </span>
            )}
          </div>
        )}
      </div>

      {/* Results Count */}
      <div style={{
        marginBottom: '2rem',
        color: '#6b7280',
        fontSize: '0.875rem'
      }}>
        Visar {filteredPages.length} av {coloringPages.length} målarbilder
      </div>

      {/* Results Grid */}
      {filteredPages.length > 0 ? (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
          gap: '1.5rem'
        }}>
          {filteredPages.map(page => (
            <ColoringPageCard key={page.id} page={page} />
          ))}
        </div>
      ) : (
        <div style={{
          textAlign: 'center',
          padding: '4rem 2rem',
          color: '#6b7280'
        }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔍</div>
          <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>
            Inga målarbilder hittades
          </h3>
          <p style={{ marginBottom: '1rem' }}>
            Prova att ändra dina filterinställningar eller sökterm.
          </p>
          <button
            onClick={() => {
              setSearchTerm('');
              setSelectedCategory('all');
              setSelectedDifficulty('all');
            }}
            style={{
              backgroundColor: '#2563eb',
              color: 'white',
              padding: '0.5rem 1rem',
              borderRadius: '0.375rem',
              border: 'none',
              cursor: 'pointer'
            }}
          >
            Rensa alla filter
          </button>
        </div>
      )}
    </div>
  );
};

const ColoringPageCard = ({ page }) => {
  return (
    <div style={{
      backgroundColor: 'white',
      borderRadius: '0.5rem',
      boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
      overflow: 'hidden',
      transition: 'transform 0.2s, box-shadow 0.2s',
      cursor: 'pointer'
    }}
    onMouseOver={(e) => {
      e.currentTarget.style.transform = 'translateY(-2px)';
      e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
    }}
    onMouseOut={(e) => {
      e.currentTarget.style.transform = 'translateY(0)';
      e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.1)';
    }}
    >
      {/* Image */}
      <div style={{
        backgroundColor: '#f3f4f6',
        aspectRatio: '3/4',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative'
      }}>
        <span style={{ color: '#6b7280', fontSize: '0.875rem' }}>
          Förhandsvisning
        </span>
        
        {/* Premium Badge */}
        {page.isPremium && (
          <div style={{
            position: 'absolute',
            top: '0.5rem',
            right: '0.5rem',
            backgroundColor: '#fbbf24',
            color: '#92400e',
            padding: '0.25rem 0.5rem',
            borderRadius: '0.25rem',
            fontSize: '0.75rem',
            fontWeight: '600'
          }}>
            PREMIUM
          </div>
        )}
      </div>

      {/* Content */}
      <div style={{ padding: '1rem' }}>
        <h3 style={{
          fontSize: '1rem',
          fontWeight: '600',
          marginBottom: '0.5rem',
          color: '#1f2937'
        }}>
          {page.title}
        </h3>
        
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          marginBottom: '1rem',
          fontSize: '0.75rem',
          color: '#6b7280'
        }}>
          <span style={{
            backgroundColor: '#e5e7eb',
            padding: '0.125rem 0.375rem',
            borderRadius: '0.25rem'
          }}>
            #{page.tags}
          </span>
        </div>

        {/* Actions */}
        <div style={{
          display: 'flex',
          gap: '0.5rem'
        }}>
          <Link
            to={`/color/${page.id}`}
            style={{
              flex: 1,
              backgroundColor: '#059669',
              color: 'white',
              padding: '0.5rem',
              borderRadius: '0.375rem',
              textDecoration: 'none',
              textAlign: 'center',
              fontSize: '0.875rem',
              fontWeight: '500'
            }}
          >
            🎨 Färglägg
          </Link>
          <Link
            to={`/page/${page.id}`}
            style={{
              backgroundColor: '#6b7280',
              color: 'white',
              padding: '0.5rem 0.75rem',
              borderRadius: '0.375rem',
              textDecoration: 'none',
              fontSize: '0.875rem'
            }}
          >
            Info
          </Link>
        </div>
      </div>
    </div>
  );
};

const selectStyle = {
  width: '100%',
  padding: '0.5rem',
  border: '2px solid #d1d5db',
  borderRadius: '0.375rem',
  fontSize: '0.875rem'
};

const filterTagStyle = {
  display: 'inline-flex',
  alignItems: 'center',
  backgroundColor: '#2563eb',
  color: 'white',
  padding: '0.25rem 0.5rem',
  borderRadius: '0.25rem',
  fontSize: '0.75rem',
  marginRight: '0.5rem'
};

export default Directory;