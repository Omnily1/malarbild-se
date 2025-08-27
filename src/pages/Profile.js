import React, { useState } from 'react';

const Profile = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const tabs = [
    { id: 'overview', name: 'Översikt', icon: '🏠' },
    { id: 'history', name: 'Historik', icon: '📜' },
    { id: 'saved', name: 'Sparade färgläggningar', icon: '🎨' },
    { id: 'billing', name: 'Fakturering', icon: '💳' },
    { id: 'privacy', name: 'Integritet', icon: '🔒' }
  ];

  const userInfo = {
    name: 'Anna Andersson',
    email: 'anna@example.com',
    plan: 'Standard',
    credits: 23,
    maxCredits: 50,
    nextRenewal: '2025-09-27'
  };

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem 1rem' }}>
      <h1 style={{
        fontSize: '2.5rem',
        marginBottom: '2rem',
        color: '#1f2937'
      }}>
        Min Profil
      </h1>

      {/* Tab Navigation */}
      <div style={{
        borderBottom: '2px solid #e5e7eb',
        marginBottom: '2rem'
      }}>
        <div style={{
          display: 'flex',
          gap: '0.5rem',
          overflowX: 'auto'
        }}>
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                padding: '0.75rem 1.5rem',
                border: 'none',
                backgroundColor: 'transparent',
                color: activeTab === tab.id ? '#2563eb' : '#6b7280',
                borderBottom: activeTab === tab.id ? '2px solid #2563eb' : '2px solid transparent',
                cursor: 'pointer',
                fontWeight: activeTab === tab.id ? '600' : '400',
                whiteSpace: 'nowrap',
                transition: 'all 0.2s'
              }}
            >
              {tab.icon} {tab.name}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && <OverviewTab userInfo={userInfo} />}
      {activeTab === 'history' && <HistoryTab />}
      {activeTab === 'saved' && <SavedTab />}
      {activeTab === 'billing' && <BillingTab userInfo={userInfo} />}
      {activeTab === 'privacy' && <PrivacyTab />}
    </div>
  );
};

const OverviewTab = ({ userInfo }) => {
  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
      gap: '2rem'
    }}>
      {/* Account Info */}
      <div style={{
        backgroundColor: 'white',
        borderRadius: '0.5rem',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
        padding: '1.5rem'
      }}>
        <h3 style={{
          fontSize: '1.25rem',
          fontWeight: '600',
          marginBottom: '1rem',
          color: '#1f2937'
        }}>
          Kontoinformation
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div>
            <label style={{ fontSize: '0.875rem', color: '#6b7280', fontWeight: '500' }}>Namn</label>
            <div style={{ fontSize: '1rem', color: '#1f2937' }}>{userInfo.name}</div>
          </div>
          <div>
            <label style={{ fontSize: '0.875rem', color: '#6b7280', fontWeight: '500' }}>E-post</label>
            <div style={{ fontSize: '1rem', color: '#1f2937' }}>{userInfo.email}</div>
          </div>
          <div>
            <label style={{ fontSize: '0.875rem', color: '#6b7280', fontWeight: '500' }}>Aktuell plan</label>
            <div style={{ fontSize: '1rem', color: '#1f2937', fontWeight: '600' }}>{userInfo.plan}</div>
          </div>
        </div>
      </div>

      {/* Credits Status */}
      <div style={{
        backgroundColor: 'white',
        borderRadius: '0.5rem',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
        padding: '1.5rem'
      }}>
        <h3 style={{
          fontSize: '1.25rem',
          fontWeight: '600',
          marginBottom: '1rem',
          color: '#1f2937'
        }}>
          Krediter
        </h3>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '1rem',
          marginBottom: '1rem'
        }}>
          <div style={{
            fontSize: '2.5rem',
            fontWeight: 'bold',
            color: '#2563eb'
          }}>
            {userInfo.credits}
          </div>
          <div style={{ color: '#6b7280' }}>av {userInfo.maxCredits} kvar</div>
        </div>
        
        {/* Progress Bar */}
        <div style={{
          backgroundColor: '#f3f4f6',
          borderRadius: '0.5rem',
          height: '0.5rem',
          marginBottom: '1rem'
        }}>
          <div style={{
            backgroundColor: '#2563eb',
            height: '100%',
            borderRadius: '0.5rem',
            width: `${(userInfo.credits / userInfo.maxCredits) * 100}%`
          }} />
        </div>
        
        <p style={{
          fontSize: '0.875rem',
          color: '#6b7280',
          marginBottom: '1rem'
        }}>
          Förnyas {userInfo.nextRenewal}
        </p>
        
        <button style={{
          backgroundColor: '#2563eb',
          color: 'white',
          padding: '0.5rem 1rem',
          borderRadius: '0.375rem',
          border: 'none',
          cursor: 'pointer',
          fontWeight: '500'
        }}>
          Köp extra krediter
        </button>
      </div>

      {/* Quick Actions */}
      <div style={{
        backgroundColor: 'white',
        borderRadius: '0.5rem',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
        padding: '1.5rem'
      }}>
        <h3 style={{
          fontSize: '1.25rem',
          fontWeight: '600',
          marginBottom: '1rem',
          color: '#1f2937'
        }}>
          Snabblänkar
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <button style={quickActionStyle}>
            🎨 Skapa ny målarbild
          </button>
          <button style={quickActionStyle}>
            📚 Bläddra katalog
          </button>
          <button style={quickActionStyle}>
            ⬆️ Uppgradera plan
          </button>
        </div>
      </div>
    </div>
  );
};

const HistoryTab = () => {
  const generatedImages = Array.from({length: 12}, (_, i) => ({
    id: i + 1,
    title: `Målarbild ${i + 1}`,
    type: ['Text-till-bild', 'Foto-konvertering', 'Ordkonst'][Math.floor(Math.random() * 3)],
    date: `2025-08-${27 - i}`,
    thumbnail: `/placeholder-${i + 1}.png`
  }));

  return (
    <div>
      <h3 style={{
        fontSize: '1.25rem',
        fontWeight: '600',
        marginBottom: '1.5rem',
        color: '#1f2937'
      }}>
        Dina genererade målarbilder
      </h3>
      
      {generatedImages.length > 0 ? (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
          gap: '1rem'
        }}>
          {generatedImages.map(image => (
            <div key={image.id} style={{
              backgroundColor: 'white',
              borderRadius: '0.5rem',
              boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
              overflow: 'hidden'
            }}>
              <div style={{
                backgroundColor: '#f3f4f6',
                aspectRatio: '3/4',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <span style={{ color: '#6b7280', fontSize: '0.875rem' }}>Förhandsbild</span>
              </div>
              <div style={{ padding: '1rem' }}>
                <h4 style={{ fontSize: '0.875rem', fontWeight: '600', marginBottom: '0.25rem' }}>
                  {image.title}
                </h4>
                <p style={{ fontSize: '0.75rem', color: '#6b7280', marginBottom: '0.5rem' }}>
                  {image.type} • {image.date}
                </p>
                <div style={{ display: 'flex', gap: '0.25rem', fontSize: '0.75rem' }}>
                  <button style={miniButtonStyle}>📥 Ladda ned</button>
                  <button style={miniButtonStyle}>🎨 Färglägg</button>
                  <button style={miniButtonStyle}>🗑️ Radera</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div style={{
          textAlign: 'center',
          padding: '3rem',
          color: '#6b7280'
        }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎨</div>
          <h3>Inga målarbilder ännu</h3>
          <p>Börja skapa dina första AI-målarbilder!</p>
        </div>
      )}
    </div>
  );
};

const SavedTab = () => {
  const savedColorings = Array.from({length: 8}, (_, i) => ({
    id: i + 1,
    name: `Min färgläggning ${i + 1}`,
    originalTitle: `Målarbild ${i + 1}`,
    lastModified: `2025-08-${25 - i}`,
    thumbnail: `/placeholder-colored-${i + 1}.png`
  }));

  return (
    <div>
      <h3 style={{
        fontSize: '1.25rem',
        fontWeight: '600',
        marginBottom: '1.5rem',
        color: '#1f2937'
      }}>
        Sparade färgläggningar
      </h3>
      
      {savedColorings.length > 0 ? (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
          gap: '1rem'
        }}>
          {savedColorings.map(coloring => (
            <div key={coloring.id} style={{
              backgroundColor: 'white',
              borderRadius: '0.5rem',
              boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
              overflow: 'hidden'
            }}>
              <div style={{
                backgroundColor: '#f3f4f6',
                aspectRatio: '3/4',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <span style={{ color: '#6b7280', fontSize: '0.875rem' }}>Färglagd</span>
              </div>
              <div style={{ padding: '1rem' }}>
                <h4 style={{ fontSize: '0.875rem', fontWeight: '600', marginBottom: '0.25rem' }}>
                  {coloring.name}
                </h4>
                <p style={{ fontSize: '0.75rem', color: '#6b7280', marginBottom: '0.5rem' }}>
                  Baserad på: {coloring.originalTitle}
                </p>
                <p style={{ fontSize: '0.75rem', color: '#6b7280', marginBottom: '0.75rem' }}>
                  Senast ändrad: {coloring.lastModified}
                </p>
                <div style={{ display: 'flex', gap: '0.25rem', fontSize: '0.75rem' }}>
                  <button style={miniButtonStyle}>✏️ Redigera</button>
                  <button style={miniButtonStyle}>📥 Ladda ned</button>
                  <button style={miniButtonStyle}>🗑️ Radera</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div style={{
          textAlign: 'center',
          padding: '3rem',
          color: '#6b7280'
        }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎨</div>
          <h3>Inga sparade färgläggningar</h3>
          <p>Börja färglägga och spara dina kreationer!</p>
        </div>
      )}
    </div>
  );
};

const BillingTab = ({ userInfo }) => {
  const invoices = [
    { id: 'INV-001', date: '2025-07-27', amount: '49 SEK', status: 'Betald', plan: 'Standard' },
    { id: 'INV-002', date: '2025-06-27', amount: '49 SEK', status: 'Betald', plan: 'Standard' },
    { id: 'INV-003', date: '2025-05-27', amount: '49 SEK', status: 'Betald', plan: 'Standard' }
  ];

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
      gap: '2rem'
    }}>
      {/* Current Plan */}
      <div style={{
        backgroundColor: 'white',
        borderRadius: '0.5rem',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
        padding: '1.5rem'
      }}>
        <h3 style={{
          fontSize: '1.25rem',
          fontWeight: '600',
          marginBottom: '1rem',
          color: '#1f2937'
        }}>
          Aktuell Plan
        </h3>
        <div style={{
          backgroundColor: '#eff6ff',
          border: '1px solid #2563eb',
          borderRadius: '0.5rem',
          padding: '1rem',
          marginBottom: '1rem'
        }}>
          <div style={{ fontSize: '1.25rem', fontWeight: '600', color: '#2563eb' }}>
            {userInfo.plan}
          </div>
          <div style={{ fontSize: '0.875rem', color: '#6b7280' }}>
            49 SEK/månad • Förnyas {userInfo.nextRenewal}
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <button style={{
            backgroundColor: '#2563eb',
            color: 'white',
            padding: '0.5rem 1rem',
            borderRadius: '0.375rem',
            border: 'none',
            cursor: 'pointer',
            fontWeight: '500'
          }}>
            ⬆️ Uppgradera till Premium
          </button>
          <button style={{
            backgroundColor: 'transparent',
            color: '#dc2626',
            padding: '0.5rem 1rem',
            borderRadius: '0.375rem',
            border: '1px solid #dc2626',
            cursor: 'pointer',
            fontWeight: '500'
          }}>
            Avsluta prenumeration
          </button>
        </div>
      </div>

      {/* Payment Method */}
      <div style={{
        backgroundColor: 'white',
        borderRadius: '0.5rem',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
        padding: '1.5rem'
      }}>
        <h3 style={{
          fontSize: '1.25rem',
          fontWeight: '600',
          marginBottom: '1rem',
          color: '#1f2937'
        }}>
          Betalmetod
        </h3>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          padding: '1rem',
          backgroundColor: '#f9fafb',
          borderRadius: '0.375rem',
          marginBottom: '1rem'
        }}>
          <div style={{ fontSize: '1.5rem' }}>💳</div>
          <div>
            <div style={{ fontWeight: '500' }}>**** **** **** 1234</div>
            <div style={{ fontSize: '0.875rem', color: '#6b7280' }}>Expires 12/26</div>
          </div>
        </div>
        <button style={{
          backgroundColor: '#6b7280',
          color: 'white',
          padding: '0.5rem 1rem',
          borderRadius: '0.375rem',
          border: 'none',
          cursor: 'pointer',
          fontWeight: '500'
        }}>
          Uppdatera betalmetod
        </button>
      </div>

      {/* Invoice History */}
      <div style={{
        backgroundColor: 'white',
        borderRadius: '0.5rem',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
        padding: '1.5rem',
        gridColumn: '1 / -1'
      }}>
        <h3 style={{
          fontSize: '1.25rem',
          fontWeight: '600',
          marginBottom: '1rem',
          color: '#1f2937'
        }}>
          Fakturahistorik
        </h3>
        <div style={{ overflow: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #e5e7eb' }}>
                <th style={{ textAlign: 'left', padding: '0.75rem', fontSize: '0.875rem', fontWeight: '600', color: '#374151' }}>Faktura</th>
                <th style={{ textAlign: 'left', padding: '0.75rem', fontSize: '0.875rem', fontWeight: '600', color: '#374151' }}>Datum</th>
                <th style={{ textAlign: 'left', padding: '0.75rem', fontSize: '0.875rem', fontWeight: '600', color: '#374151' }}>Plan</th>
                <th style={{ textAlign: 'left', padding: '0.75rem', fontSize: '0.875rem', fontWeight: '600', color: '#374151' }}>Belopp</th>
                <th style={{ textAlign: 'left', padding: '0.75rem', fontSize: '0.875rem', fontWeight: '600', color: '#374151' }}>Status</th>
                <th style={{ textAlign: 'left', padding: '0.75rem', fontSize: '0.875rem', fontWeight: '600', color: '#374151' }}>Ladda ned</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map(invoice => (
                <tr key={invoice.id} style={{ borderBottom: '1px solid #f3f4f6' }}>
                  <td style={{ padding: '0.75rem', fontSize: '0.875rem' }}>{invoice.id}</td>
                  <td style={{ padding: '0.75rem', fontSize: '0.875rem' }}>{invoice.date}</td>
                  <td style={{ padding: '0.75rem', fontSize: '0.875rem' }}>{invoice.plan}</td>
                  <td style={{ padding: '0.75rem', fontSize: '0.875rem' }}>{invoice.amount}</td>
                  <td style={{ padding: '0.75rem' }}>
                    <span style={{
                      backgroundColor: '#dcfce7',
                      color: '#15803d',
                      padding: '0.125rem 0.5rem',
                      borderRadius: '0.25rem',
                      fontSize: '0.75rem',
                      fontWeight: '500'
                    }}>
                      {invoice.status}
                    </span>
                  </td>
                  <td style={{ padding: '0.75rem' }}>
                    <button style={{
                      backgroundColor: '#f3f4f6',
                      color: '#374151',
                      padding: '0.25rem 0.5rem',
                      borderRadius: '0.25rem',
                      border: 'none',
                      cursor: 'pointer',
                      fontSize: '0.75rem'
                    }}>
                      PDF
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const PrivacyTab = () => {
  const [galleryVisible, setGalleryVisible] = useState(true);
  const [emailNotifications, setEmailNotifications] = useState(true);

  return (
    <div style={{
      maxWidth: '600px'
    }}>
      <h3 style={{
        fontSize: '1.25rem',
        fontWeight: '600',
        marginBottom: '1.5rem',
        color: '#1f2937'
      }}>
        Integritetsinstillningar
      </h3>
      
      <div style={{
        backgroundColor: 'white',
        borderRadius: '0.5rem',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
        padding: '1.5rem'
      }}>
        <div style={{ marginBottom: '2rem' }}>
          <label style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            cursor: 'pointer',
            fontSize: '1rem',
            fontWeight: '500'
          }}>
            <input
              type="checkbox"
              checked={galleryVisible}
              onChange={(e) => setGalleryVisible(e.target.checked)}
              style={{ transform: 'scale(1.2)' }}
            />
            Visa mina skapelser i galleriet
          </label>
          <p style={{
            fontSize: '0.875rem',
            color: '#6b7280',
            marginTop: '0.5rem',
            marginLeft: '2rem'
          }}>
            Låt andra användare se och inspireras av dina färgläggningar
          </p>
        </div>

        <div style={{ marginBottom: '2rem' }}>
          <label style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            cursor: 'pointer',
            fontSize: '1rem',
            fontWeight: '500'
          }}>
            <input
              type="checkbox"
              checked={emailNotifications}
              onChange={(e) => setEmailNotifications(e.target.checked)}
              style={{ transform: 'scale(1.2)' }}
            />
            E-postnotifikationer
          </label>
          <p style={{
            fontSize: '0.875rem',
            color: '#6b7280',
            marginTop: '0.5rem',
            marginLeft: '2rem'
          }}>
            Få uppdateringar om nya funktioner och tips
          </p>
        </div>

        <div style={{
          borderTop: '1px solid #e5e7eb',
          paddingTop: '2rem'
        }}>
          <h4 style={{
            fontSize: '1rem',
            fontWeight: '600',
            marginBottom: '1rem',
            color: '#dc2626'
          }}>
            Farlig zon
          </h4>
          <p style={{
            fontSize: '0.875rem',
            color: '#6b7280',
            marginBottom: '1rem'
          }}>
            Detta kommer att radera alla dina data permanent. Denna åtgärd kan inte ångras.
          </p>
          <button style={{
            backgroundColor: '#dc2626',
            color: 'white',
            padding: '0.5rem 1rem',
            borderRadius: '0.375rem',
            border: 'none',
            cursor: 'pointer',
            fontWeight: '500'
          }}>
            Radera konto
          </button>
        </div>
      </div>
    </div>
  );
};

const quickActionStyle = {
  backgroundColor: '#f9fafb',
  color: '#374151',
  padding: '0.75rem',
  borderRadius: '0.375rem',
  border: '1px solid #e5e7eb',
  cursor: 'pointer',
  fontWeight: '500',
  textAlign: 'left',
  width: '100%',
  transition: 'background-color 0.2s'
};

const miniButtonStyle = {
  backgroundColor: '#f3f4f6',
  color: '#374151',
  padding: '0.25rem 0.5rem',
  borderRadius: '0.25rem',
  border: 'none',
  cursor: 'pointer',
  fontSize: '0.75rem'
};

export default Profile;