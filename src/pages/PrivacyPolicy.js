import React from 'react';
import { PageLayout, Section, Heading, Text } from '../components/SharedComponents';
import { designSystem } from '../styles/designSystem';

const PrivacyPolicy = () => {
  return (
    <PageLayout
      title="🔒 Integritetspolicy"
      description="Så hanterar vi dina personuppgifter på Målarbild.se"
    >
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <Text size="base" style={{ marginBottom: designSystem.spacing.xl }}>
          Senast uppdaterad: 27 augusti 2025
        </Text>

        <Section padding="xl">
          <Heading level={2}>Vem vi är</Heading>
          <Text size="sm">
            Målarbild.se är en tjänst som utvecklas i Sverige för att hjälpa familjer och kreatörer att skapa och färglägga målarbilder med hjälp av AI-teknik.
          </Text>
        </Section>

        <Section padding="xl">
          <Heading level={2}>Vilka uppgifter vi samlar in</Heading>
          <Heading level={3}>Kontouppgifter</Heading>
          <Text size="sm">
            När du skapar ett konto samlar vi in:
          </Text>
          <ul style={{ marginLeft: designSystem.spacing.lg, marginBottom: designSystem.spacing.lg }}>
            <li style={{ fontSize: designSystem.typography.fontSize.sm, marginBottom: designSystem.spacing.xs }}>E-postadress</li>
            <li style={{ fontSize: designSystem.typography.fontSize.sm, marginBottom: designSystem.spacing.xs }}>Lösenord (krypterat)</li>
            <li style={{ fontSize: designSystem.typography.fontSize.sm, marginBottom: designSystem.spacing.xs }}>Användarnamn (valfritt)</li>
          </ul>

          <Heading level={3}>Användningsdata</Heading>
          <Text size="sm">
            Vi samlar in information om hur du använder tjänsten:
          </Text>
          <ul style={{ marginLeft: designSystem.spacing.lg, marginBottom: designSystem.spacing.lg }}>
            <li style={{ fontSize: designSystem.typography.fontSize.sm, marginBottom: designSystem.spacing.xs }}>Skapade målarbilder och prompts</li>
            <li style={{ fontSize: designSystem.typography.fontSize.sm, marginBottom: designSystem.spacing.xs }}>Användarstatistik (sidvisningar, klick)</li>
            <li style={{ fontSize: designSystem.typography.fontSize.sm, marginBottom: designSystem.spacing.xs }}>Teknisk information (browser, IP-adress)</li>
          </ul>
        </Section>

        <Section padding="xl">
          <Heading level={2}>Barn och GDPR</Heading>
          <Text size="sm">
            Vi följer strikt GDPR-reglerna för barn:
          </Text>
          <ul style={{ marginLeft: designSystem.spacing.lg, marginBottom: designSystem.spacing.lg }}>
            <li style={{ fontSize: designSystem.typography.fontSize.sm, marginBottom: designSystem.spacing.xs }}>Barn under 13 år kräver föräldrasamtycke</li>
            <li style={{ fontSize: designSystem.typography.fontSize.sm, marginBottom: designSystem.spacing.xs }}>Minimal datainsamling för barn</li>
            <li style={{ fontSize: designSystem.typography.fontSize.sm, marginBottom: designSystem.spacing.xs }}>Inga riktade annonser till barn</li>
            <li style={{ fontSize: designSystem.typography.fontSize.sm, marginBottom: designSystem.spacing.xs }}>Föräldrar kan när som helst begära radering</li>
          </ul>
        </Section>

        <Section padding="xl">
          <Heading level={2}>Hur vi använder dina uppgifter</Heading>
          <Text size="sm">
            Dina personuppgifter används för att:
          </Text>
          <ul style={{ marginLeft: designSystem.spacing.lg, marginBottom: designSystem.spacing.lg }}>
            <li style={{ fontSize: designSystem.typography.fontSize.sm, marginBottom: designSystem.spacing.xs }}>Tillhandahålla och förbättra tjänsten</li>
            <li style={{ fontSize: designSystem.typography.fontSize.sm, marginBottom: designSystem.spacing.xs }}>Hantera ditt konto och prenumerationer</li>
            <li style={{ fontSize: designSystem.typography.fontSize.sm, marginBottom: designSystem.spacing.xs }}>Skicka viktiga uppdateringar om tjänsten</li>
            <li style={{ fontSize: designSystem.typography.fontSize.sm, marginBottom: designSystem.spacing.xs }}>Förhindra missbruk och bedrägerier</li>
          </ul>
        </Section>

        <Section padding="xl">
          <Heading level={2}>Cookies och spårning</Heading>
          <Text size="sm">
            Vi använder nödvändiga cookies för att tjänsten ska fungera. Du kan inte använda tjänsten utan dessa cookies. Vi använder inga spårningscookies från tredje part.
          </Text>
        </Section>

        <Section padding="xl">
          <Heading level={2}>Datalagring och säkerhet</Heading>
          <Text size="sm">
            All data lagras säkert i EU/Sverige. Vi använder branschstandarder för kryptering och säkerhet. Dina målarbilder och kreationer ägs av dig.
          </Text>
        </Section>

        <Section padding="xl">
          <Heading level={2}>Dina rättigheter</Heading>
          <Text size="sm">
            Enligt GDPR har du rätt att:
          </Text>
          <ul style={{ marginLeft: designSystem.spacing.lg, marginBottom: designSystem.spacing.lg }}>
            <li style={{ fontSize: designSystem.typography.fontSize.sm, marginBottom: designSystem.spacing.xs }}>Få information om vilka uppgifter vi har</li>
            <li style={{ fontSize: designSystem.typography.fontSize.sm, marginBottom: designSystem.spacing.xs }}>Rätta felaktiga uppgifter</li>
            <li style={{ fontSize: designSystem.typography.fontSize.sm, marginBottom: designSystem.spacing.xs }}>Radera dina uppgifter</li>
            <li style={{ fontSize: designSystem.typography.fontSize.sm, marginBottom: designSystem.spacing.xs }}>Flytta dina data till annan tjänst</li>
            <li style={{ fontSize: designSystem.typography.fontSize.sm, marginBottom: designSystem.spacing.xs }}>Invända mot behandling</li>
          </ul>
        </Section>

        <Section padding="xl">
          <Heading level={2}>Kontakta oss</Heading>
          <Text size="sm">
            För frågor om integritet, kontakta oss på: privacy@målarbild.se
          </Text>
        </Section>
      </div>
    </PageLayout>
  );
};

export default PrivacyPolicy;