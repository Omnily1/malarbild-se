import React from 'react';
import { PageLayout, Section, Heading, Text } from '../components/SharedComponents';
import { designSystem } from '../styles/designSystem';

const Terms = () => {
  return (
    <PageLayout
      title="📜 Användarpolicy"
      description="Villkor för användning av Målarbild.se"
    >
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <Text size="base" style={{ marginBottom: designSystem.spacing.xl }}>
          Senast uppdaterad: 27 augusti 2025
        </Text>

        <Section padding="xl">
          <Heading level={2}>Tjänstens syfte</Heading>
          <Text size="sm">
            Målarbild.se är en kreativ plattform som använder AI-teknik för att hjälpa användare att skapa målarbilder. Tjänsten riktar sig till familjer, barn och kreatörer i alla åldrar.
          </Text>
        </Section>

        <Section padding="xl">
          <Heading level={2}>Användarkonto</Heading>
          <Text size="sm">
            För att använda alla funktioner behöver du skapa ett konto. Du är ansvarig för:
          </Text>
          <ul style={{ marginLeft: designSystem.spacing.lg, marginBottom: designSystem.spacing.lg }}>
            <li style={{ fontSize: designSystem.typography.fontSize.sm, marginBottom: designSystem.spacing.xs }}>Hålla dina inloggningsuppgifter säkra</li>
            <li style={{ fontSize: designSystem.typography.fontSize.sm, marginBottom: designSystem.spacing.xs }}>All aktivitet på ditt konto</li>
            <li style={{ fontSize: designSystem.typography.fontSize.sm, marginBottom: designSystem.spacing.xs }}>Rapportera olämpligt innehåll</li>
          </ul>
        </Section>

        <Section padding="xl">
          <Heading level={2}>Licenser och ägandeskap</Heading>
          
          <Heading level={3}>Gratis Plan</Heading>
          <Text size="sm">
            Målarbilder skapade med gratis-planen får användas för:
          </Text>
          <ul style={{ marginLeft: designSystem.spacing.lg, marginBottom: designSystem.spacing.lg }}>
            <li style={{ fontSize: designSystem.typography.fontSize.sm, marginBottom: designSystem.spacing.xs }}>Personligt bruk</li>
            <li style={{ fontSize: designSystem.typography.fontSize.sm, marginBottom: designSystem.spacing.xs }}>Utbildningssyfte (skolor, förskolor)</li>
            <li style={{ fontSize: designSystem.typography.fontSize.sm, marginBottom: designSystem.spacing.xs }}>Icke-kommersiell delning</li>
          </ul>

          <Heading level={3}>Premium Plan</Heading>
          <Text size="sm">
            Premium-användare får utökade rättigheter:
          </Text>
          <ul style={{ marginLeft: designSystem.spacing.lg, marginBottom: designSystem.spacing.lg }}>
            <li style={{ fontSize: designSystem.typography.fontSize.sm, marginBottom: designSystem.spacing.xs }}>Kommersiell användning tillåten</li>
            <li style={{ fontSize: designSystem.typography.fontSize.sm, marginBottom: designSystem.spacing.xs }}>Sälja målarböcker (max 1000 ex/år)</li>
            <li style={{ fontSize: designSystem.typography.fontSize.sm, marginBottom: designSystem.spacing.xs }}>Använda i kommersiella projekt</li>
          </ul>
        </Section>

        <Section padding="xl">
          <Heading level={2}>Förbjudet innehåll</Heading>
          <Text size="sm">
            Du får inte skapa eller ladda upp innehåll som:
          </Text>
          <ul style={{ marginLeft: designSystem.spacing.lg, marginBottom: designSystem.spacing.lg }}>
            <li style={{ fontSize: designSystem.typography.fontSize.sm, marginBottom: designSystem.spacing.xs }}>Kränker andras upphovsrätt</li>
            <li style={{ fontSize: designSystem.typography.fontSize.sm, marginBottom: designSystem.spacing.xs }}>Är våldsamt, pornografiskt eller olagligt</li>
            <li style={{ fontSize: designSystem.typography.fontSize.sm, marginBottom: designSystem.spacing.xs }}>Innehåller hatiska meddelanden</li>
            <li style={{ fontSize: designSystem.typography.fontSize.sm, marginBottom: designSystem.spacing.xs }}>Kan skada barn eller minderåriga</li>
            <li style={{ fontSize: designSystem.typography.fontSize.sm, marginBottom: designSystem.spacing.xs }}>Innehåller personlig information om andra</li>
          </ul>
        </Section>

        <Section padding="xl">
          <Heading level={2}>Krediter och betalning</Heading>
          <Text size="sm">
            Krediter används för AI-generering. Obs:
          </Text>
          <ul style={{ marginLeft: designSystem.spacing.lg, marginBottom: designSystem.spacing.lg }}>
            <li style={{ fontSize: designSystem.typography.fontSize.sm, marginBottom: designSystem.spacing.xs }}>Krediter återbetalas ej</li>
            <li style={{ fontSize: designSystem.typography.fontSize.sm, marginBottom: designSystem.spacing.xs }}>Krediter försvinner ej vid avbokning (gäller till periodens slut)</li>
            <li style={{ fontSize: designSystem.typography.fontSize.sm, marginBottom: designSystem.spacing.xs }}>Tekniska fel som hindrar generering ger inte kreditdragning</li>
          </ul>
        </Section>

        <Section padding="xl">
          <Heading level={2}>Prenumerationer</Heading>
          <Text size="sm">
            Prenumerationer förnyas automatiskt. Du kan avboka när som helst utan bindningstid. Avbokning träder i kraft nästa faktureringsperiod.
          </Text>
        </Section>

        <Section padding="xl">
          <Heading level={2}>Ansvarsbegränsning</Heading>
          <Text size="sm">
            Målarbild.se tillhandahålls "som den är". Vi garanterar inte att:
          </Text>
          <ul style={{ marginLeft: designSystem.spacing.lg, marginBottom: designSystem.spacing.lg }}>
            <li style={{ fontSize: designSystem.typography.fontSize.sm, marginBottom: designSystem.spacing.xs }}>Tjänsten alltid är tillgänglig</li>
            <li style={{ fontSize: designSystem.typography.fontSize.sm, marginBottom: designSystem.spacing.xs }}>AI-generering alltid ger önskat resultat</li>
            <li style={{ fontSize: designSystem.typography.fontSize.sm, marginBottom: designSystem.spacing.xs }}>Inga tekniska fel förekommer</li>
          </ul>
        </Section>

        <Section padding="xl">
          <Heading level={2}>Ändringar av villkor</Heading>
          <Text size="sm">
            Vi kan uppdatera dessa villkor. Väsentliga ändringar meddelas via e-post 30 dagar i förväg. Fortsatt användning innebär att du accepterar de nya villkoren.
          </Text>
        </Section>

        <Section padding="xl">
          <Heading level={2}>Kontakt och support</Heading>
          <Text size="sm">
            För frågor om villkoren, kontakta oss på: support@målarbild.se
          </Text>
        </Section>

        <Section padding="xl">
          <Heading level={2}>Gällande rätt</Heading>
          <Text size="sm">
            Dessa villkor styrs av svensk lag. Eventuella tvister avgörs av svensk domstol.
          </Text>
        </Section>
      </div>
    </PageLayout>
  );
};

export default Terms;