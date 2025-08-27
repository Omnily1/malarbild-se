import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { designSystem, componentStyles } from '../styles/designSystem';
import { PageLayout, Card, Button, Grid, Heading, Text } from '../components/SharedComponents';

const Pricing = () => {
  const [billingPeriod, setBillingPeriod] = useState('monthly');

  const plans = [
    {
      id: 'free',
      name: 'Gratis',
      price: { monthly: 0, yearly: 0 },
      credits: 5,
      features: [
        '5 krediter per månad',
        'Grundläggande målarbilder',
        'Lågupplösta filer (PNG)',
        'Watermark på nedladdningar',
        'Online-färgläggare',
        'Community-support'
      ],
      popular: false,
      buttonText: 'Börja gratis',
      buttonLink: '/auth/signup'
    },
    {
      id: 'standard',
      name: 'Standard',
      price: { monthly: 49, yearly: 490 },
      credits: 50,
      features: [
        '50 krediter per månad',
        'Alla målarbilder',
        'Högupplösta filer (PNG/PDF)',
        'Ingen watermark',
        'Premium färgpaletter',
        'AI-upscale funktion',
        'E-postsuport'
      ],
      popular: true,
      buttonText: 'Välj Standard',
      buttonLink: '/auth/signup'
    },
    {
      id: 'premium',
      name: 'Premium',
      price: { monthly: 99, yearly: 990 },
      credits: 'Obegränsat',
      features: [
        'Obegränsade krediter',
        'Alla målarbilder + premium',
        'Bokgenerator (sagoböcker)',
        'SVG-export',
        'Prioriterat stöd',
        'Tidig access till nya funktioner',
        'Kommersiell licens',
        'Bulk-nedladdningar'
      ],
      popular: false,
      buttonText: 'Välj Premium',
      buttonLink: '/auth/signup'
    }
  ];

  const faqs = [
    {
      question: 'Vad är krediter och hur fungerar de?',
      answer: 'Krediter används för att generera AI-målarbilder. Text-till-bild kostar 1 kredit, foto-konvertering kostar 2 krediter. Katalogen är alltid gratis att använda.'
    },
    {
      question: 'Kan jag använda bilderna kommersiellt?',
      answer: 'Premium-planen inkluderar kommersiell licens. Gratis och Standard-planer är endast för personlig användning.'
    },
    {
      question: 'Vad händer om mina krediter tar slut?',
      answer: 'Du kan köpa extra krediter eller uppgradera din plan. Dina sparade målarbilder förblir tillgängliga.'
    },
    {
      question: 'Kan jag avboka när som helst?',
      answer: 'Ja, du kan avboka din prenumeration när som helst. Dina krediter gäller till nästa faktureringsperiod.'
    }
  ];

  return (
    <PageLayout
      title="💎 Välj Din Perfekta Plan"
      description="Skapa obegränsat med våra kraftfulla AI-verktyg. Alla planer inkluderar full tillgång till hela vår katalog."
    >

      {/* Billing Period Toggle */}
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        marginBottom: '3rem'
      }}>
        <div style={{
          backgroundColor: '#f3f4f6',
          borderRadius: '0.5rem',
          padding: '0.25rem',
          display: 'flex'
        }}>
          <button
            onClick={() => setBillingPeriod('monthly')}
            style={{
              padding: '0.5rem 1.5rem',
              borderRadius: '0.375rem',
              border: 'none',
              backgroundColor: billingPeriod === 'monthly' ? '#2563eb' : 'transparent',
              color: billingPeriod === 'monthly' ? 'white' : '#6b7280',
              cursor: 'pointer',
              fontWeight: '500'
            }}
          >
            Månadsvis
          </button>
          <button
            onClick={() => setBillingPeriod('yearly')}
            style={{
              padding: '0.5rem 1.5rem',
              borderRadius: '0.375rem',
              border: 'none',
              backgroundColor: billingPeriod === 'yearly' ? '#2563eb' : 'transparent',
              color: billingPeriod === 'yearly' ? 'white' : '#6b7280',
              cursor: 'pointer',
              fontWeight: '500',
              position: 'relative'
            }}
          >
            Årsvis
            <span style={{
              position: 'absolute',
              top: '-0.5rem',
              right: '-0.5rem',
              backgroundColor: '#10b981',
              color: 'white',
              fontSize: '0.75rem',
              padding: '0.125rem 0.375rem',
              borderRadius: '0.25rem'
            }}>
              -17%
            </span>
          </button>
        </div>
      </div>

      {/* Plans */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '2rem',
        marginBottom: '4rem'
      }}>
        {plans.map(plan => (
          <PlanCard 
            key={plan.id} 
            plan={plan} 
            billingPeriod={billingPeriod} 
          />
        ))}
      </div>

      {/* FAQ Section */}
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h2 style={{
          fontSize: '2rem',
          textAlign: 'center',
          marginBottom: '2rem',
          color: '#1f2937'
        }}>
          Vanliga frågor
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {faqs.map((faq, index) => (
            <div key={index} style={{
              backgroundColor: 'white',
              borderRadius: '0.5rem',
              boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
              padding: '1.5rem'
            }}>
              <h3 style={{
                fontSize: '1.125rem',
                fontWeight: '600',
                marginBottom: '0.75rem',
                color: '#1f2937'
              }}>
                {faq.question}
              </h3>
              <p style={{
                color: '#6b7280',
                lineHeight: 1.6,
                margin: 0
              }}>
                {faq.answer}
              </p>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '2rem' }}>
          <Link 
            to="/faq"
            style={{
              color: '#2563eb',
              textDecoration: 'none',
              fontWeight: '500'
            }}
          >
            Fler frågor och svar →
          </Link>
        </div>
      </div>
    </PageLayout>
  );
};

const PlanCard = ({ plan, billingPeriod }) => {
  const price = plan.price[billingPeriod];
  const savings = billingPeriod === 'yearly' && plan.id !== 'free' ? Math.round(((plan.price.monthly * 12) - plan.price.yearly) / (plan.price.monthly * 12) * 100) : 0;

  return (
    <Card
      hover={false}
      gradient={plan.popular ? designSystem.gradients.primary : undefined}
      style={{
        textAlign: 'center',
        border: plan.popular ? `3px solid transparent` : undefined,
        background: plan.popular ? 
          `${componentStyles.card.base.background}, ${designSystem.gradients.primary}` : 
          componentStyles.card.base.background,
        backgroundOrigin: plan.popular ? 'border-box' : undefined,
        backgroundClip: plan.popular ? 'content-box, border-box' : undefined,
        boxShadow: plan.popular ? designSystem.shadows.xl : componentStyles.card.base.boxShadow
      }}
    >
      {plan.popular && (
        <div style={{
          position: 'absolute',
          top: '-12px',
          left: '50%',
          transform: 'translateX(-50%)',
          background: designSystem.gradients.primary,
          color: 'white',
          padding: `${designSystem.spacing.xs} ${designSystem.spacing.lg}`,
          borderRadius: designSystem.borderRadius.full,
          fontSize: designSystem.typography.fontSize.xs,
          fontWeight: designSystem.typography.fontWeight.semibold,
          fontFamily: designSystem.typography.fontFamily.primary
        }}>
          ⭐ MEST POPULÄR
        </div>
      )}

      <h3 style={{
        fontSize: '1.5rem',
        fontWeight: 'bold',
        marginBottom: '1rem',
        color: '#1f2937'
      }}>
        {plan.name}
      </h3>

      <div style={{
        marginBottom: '1.5rem'
      }}>
        <div style={{
          fontSize: '3rem',
          fontWeight: 'bold',
          color: plan.popular ? '#2563eb' : '#1f2937',
          marginBottom: '0.25rem'
        }}>
          {price === 0 ? 'Gratis' : `${price} SEK`}
        </div>
        {price > 0 && (
          <div style={{
            color: '#6b7280',
            fontSize: '0.875rem'
          }}>
            per {billingPeriod === 'monthly' ? 'månad' : 'år'}
            {savings > 0 && (
              <span style={{ color: '#10b981', fontWeight: '600' }}>
                {' '}(Spara {savings}%)
              </span>
            )}
          </div>
        )}
      </div>

      <div style={{
        fontSize: '1.125rem',
        fontWeight: '600',
        marginBottom: '1.5rem',
        color: '#374151'
      }}>
        {typeof plan.credits === 'string' ? plan.credits : `${plan.credits} krediter/månad`}
      </div>

      <ul style={{
        listStyle: 'none',
        padding: 0,
        margin: '0 0 2rem 0',
        textAlign: 'left'
      }}>
        {plan.features.map((feature, index) => (
          <li key={index} style={{
            display: 'flex',
            alignItems: 'center',
            marginBottom: '0.5rem',
            fontSize: '0.875rem',
            color: '#374151'
          }}>
            <span style={{
              color: '#10b981',
              marginRight: '0.5rem'
            }}>✓</span>
            {feature}
          </li>
        ))}
      </ul>

      <Link
        to={plan.buttonLink}
        style={{
          display: 'block',
          backgroundColor: plan.popular ? '#2563eb' : '#6b7280',
          color: 'white',
          padding: '0.75rem 1.5rem',
          borderRadius: '0.5rem',
          textDecoration: 'none',
          fontWeight: '600',
          transition: 'background-color 0.2s'
        }}
      >
        {plan.buttonText}
      </Link>
    </Card>
  );
};

export default Pricing;