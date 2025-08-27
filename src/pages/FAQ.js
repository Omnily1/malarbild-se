import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const FAQ = () => {
  const [openQuestion, setOpenQuestion] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const faqCategories = [
    {
      category: 'Kom igång',
      questions: [
        {
          id: 1,
          question: 'Hur skapar jag mitt första konto?',
          answer: 'Klicka på "Skapa konto" och fyll i din e-postadress och ett säkert lösenord. Du får sedan 5 gratis krediter att experimentera med!'
        },
        {
          id: 2,
          question: 'Vad är krediter och hur använder jag dem?',
          answer: 'Krediter används för att generera AI-målarbilder. Text-till-bild kostar 1 kredit, foto-konvertering kostar 2 krediter. Katalogen och färgläggaren är alltid gratis att använda.'
        },
        {
          id: 3,
          question: 'Kan jag använda tjänsten utan att registrera mig?',
          answer: 'Ja! Du kan bläddra i katalogen och ladda ned gratis målarbilder utan konto. För AI-generering och för att spara dina skapelser behöver du dock ett konto.'
        }
      ]
    },
    {
      category: 'Planer & krediter',
      questions: [
        {
          id: 4,
          question: 'Vilken plan passar mig bäst?',
          answer: 'Börja med gratis planen för att testa tjänsten. Standard (49 SEK/mån) passar de flesta familjer. Premium (99 SEK/mån) är perfekt för intensiv användning och kommersiell licens.'
        },
        {
          id: 5,
          question: 'Vad händer om mina krediter tar slut?',
          answer: 'Du kan köpa extra krediter separat eller uppgradera din plan. Dina sparade målarbilder och färgläggningar förblir tillgängliga även om krediterna tar slut.'
        },
        {
          id: 6,
          question: 'Kan jag avboka när som helst?',
          answer: 'Ja, du kan avboka din prenumeration när som helst utan bindningstid. Dina krediter gäller till nästa faktureringsperiod, och du behåller tillgång till allt du skapat.'
        }
      ]
    },
    {
      category: 'Utskrift & format',
      questions: [
        {
          id: 7,
          question: 'Vilka filformat kan jag ladda ned?',
          answer: 'Gratis: PNG med watermark. Standard/Premium: högupplösta PNG och PDF utan watermark. Premium får också SVG-format för vektorbilder.'
        },
        {
          id: 8,
          question: 'Hur stor upplösning har målarbilderna?',
          answer: 'Standard-upplösningen är 2480x3508 pixlar (A4 i 300 DPI), perfekt för utskrift. Premium-användare kan använda AI-upscale för ännu högre upplösning.'
        },
        {
          id: 9,
          question: 'Vilka papper rekommenderar ni för utskrift?',
          answer: 'För bästa resultat, använd matt fotopapper (200-250g) eller högkvalitativt kopieringspapper (120g). Undvik glänsande papper då det kan vara svårt att färglägga på.'
        }
      ]
    },
    {
      category: 'Barn & säkerhet',
      questions: [
        {
          id: 10,
          question: 'Är tjänsten säker för barn?',
          answer: 'Ja! Vi har barnvänliga filter och all AI-genererat innehåll granskas. Barn under 13 år behöver föräldragodkännande enligt GDPR.'
        },
        {
          id: 11,
          question: 'Kan barn använda färgläggaren självständigt?',
          answer: 'Absolut! Färgläggaren är designad för att vara enkel och intuitivt för barn från 3 år. Vi har också special-verktyg som tjocka penslar för mindre barn.'
        },
        {
          id: 12,
          question: 'Hur hanterar ni barnens personliga data?',
          answer: 'Vi följer strikt GDPR och lagrar minimal data. Barn under 13 kan inte skapa publika gallerier och all data krypteras. Föräldrar kan när som helst begära radering.'
        }
      ]
    },
    {
      category: 'Licens',
      questions: [
        {
          id: 13,
          question: 'Får jag sälja målarböcker jag skapat?',
          answer: 'Med Premium-planen får du kommersiell licens för alla målarbilder du genererar. Gratis och Standard är endast för personlig användning.'
        },
        {
          id: 14,
          question: 'Kan jag använda bilderna i skolan?',
          answer: 'Ja! Utbildningssyfte räknas som personlig användning och är tillåtet för alla planer. Lärare får gärna använda målarbilderna i undervisningen.'
        },
        {
          id: 15,
          question: 'Vad gäller för bilderna i katalogen?',
          answer: 'Alla bilder i katalogen är fria att använda för personligt bruk. För kommersiell användning av katalogbilderna krävs Premium-plan.'
        }
      ]
    }
  ];

  const toggleQuestion = (questionId) => {
    setOpenQuestion(openQuestion === questionId ? null : questionId);
  };

  const filteredCategories = faqCategories.map(category => ({
    ...category,
    questions: category.questions.filter(q => 
      q.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      q.answer.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })).filter(category => category.questions.length > 0);

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem 1rem' }}>
      <h1 style={{
        fontSize: '2.5rem',
        textAlign: 'center',
        marginBottom: '1rem',
        color: '#1f2937'
      }}>
        Vanliga frågor
      </h1>
      <p style={{
        textAlign: 'center',
        color: '#6b7280',
        marginBottom: '3rem',
        maxWidth: '600px',
        margin: '0 auto 3rem'
      }}>
        Hittar du inte svaret du söker? Kontakta oss gärna!
      </p>

      {/* Search */}
      <div style={{ marginBottom: '3rem' }}>
        <input
          type="text"
          placeholder="Sök i frågor och svar..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            width: '100%',
            padding: '0.75rem 1rem',
            border: '2px solid #d1d5db',
            borderRadius: '0.5rem',
            fontSize: '1rem'
          }}
        />
      </div>

      {/* FAQ Categories */}
      {filteredCategories.length > 0 ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {filteredCategories.map(category => (
            <div key={category.category}>
              <h2 style={{
                fontSize: '1.5rem',
                fontWeight: '600',
                marginBottom: '1rem',
                color: '#1f2937',
                paddingBottom: '0.5rem',
                borderBottom: '2px solid #e5e7eb'
              }}>
                {category.category}
              </h2>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {category.questions.map(faq => (
                  <div
                    key={faq.id}
                    style={{
                      backgroundColor: 'white',
                      borderRadius: '0.5rem',
                      boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                      overflow: 'hidden'
                    }}
                  >
                    <button
                      onClick={() => toggleQuestion(faq.id)}
                      style={{
                        width: '100%',
                        padding: '1rem 1.5rem',
                        backgroundColor: 'transparent',
                        border: 'none',
                        textAlign: 'left',
                        cursor: 'pointer',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        fontSize: '1rem',
                        fontWeight: '500',
                        color: '#1f2937'
                      }}
                    >
                      <span>{faq.question}</span>
                      <span style={{
                        fontSize: '1.25rem',
                        transform: openQuestion === faq.id ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.2s'
                      }}>
                        ▼
                      </span>
                    </button>
                    
                    {openQuestion === faq.id && (
                      <div style={{
                        padding: '0 1.5rem 1.5rem 1.5rem',
                        borderTop: '1px solid #f3f4f6'
                      }}>
                        <p style={{
                          color: '#6b7280',
                          lineHeight: 1.6,
                          margin: '0.75rem 0 0 0'
                        }}>
                          {faq.answer}
                        </p>
                      </div>
                    )}
                  </div>
                ))}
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
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔍</div>
          <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>
            Inga frågor hittades
          </h3>
          <p>Prova att söka med andra ord eller rensa sökfältet.</p>
        </div>
      )}

      {/* Contact Section */}
      <div style={{
        backgroundColor: '#f8fafc',
        borderRadius: '0.5rem',
        padding: '2rem',
        textAlign: 'center',
        marginTop: '3rem'
      }}>
        <h3 style={{
          fontSize: '1.5rem',
          fontWeight: '600',
          marginBottom: '1rem',
          color: '#1f2937'
        }}>
          Hittade du inte svaret?
        </h3>
        <p style={{
          color: '#6b7280',
          marginBottom: '1.5rem'
        }}>
          Vårt supportteam hjälper gärna till! Vi svarar vanligtvis inom 24 timmar.
        </p>
        <div style={{
          display: 'flex',
          gap: '1rem',
          justifyContent: 'center',
          flexWrap: 'wrap'
        }}>
          <Link
            to="/contact"
            style={{
              backgroundColor: '#2563eb',
              color: 'white',
              padding: '0.75rem 1.5rem',
              borderRadius: '0.375rem',
              textDecoration: 'none',
              fontWeight: '500'
            }}
          >
            ✉️ Kontakta support
          </Link>
          <Link
            to="/pricing"
            style={{
              backgroundColor: 'white',
              color: '#2563eb',
              border: '2px solid #2563eb',
              padding: '0.75rem 1.5rem',
              borderRadius: '0.375rem',
              textDecoration: 'none',
              fontWeight: '500'
            }}
          >
            💳 Se priser
          </Link>
        </div>
      </div>
    </div>
  );
};

export default FAQ;