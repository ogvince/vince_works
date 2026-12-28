<template>
  <ContentPanel id="legal" labelledby="legal-title" :lang="locale">
    <h1 id="legal-title" tabindex="-1">{{ fr ? 'MENTIONS LÉGALES' : 'LEGAL NOTICE' }}</h1>

    <section>
      <h2>01 — {{ fr ? 'Éditeur' : 'Publisher' }}</h2>
      <p>{{ fr ? 'vince.works est un site vitrine qui présente mon travail de direction artistique et de design. Toute prise de contact se fait par e-mail.' : 'vince.works is a portfolio showcasing my art direction and design practice. All enquiries are made by email.' }}</p>
      <p>{{ fr ? 'Éditeur et directeur de la publication : Vincent Dominique Jean-Marc Gorin, entrepreneur individuel (EI).' : 'Publisher and publication director: Vincent Dominique Jean-Marc Gorin, sole proprietor registered in France (EI).' }}<br />
        {{ fr ? 'Immatriculé au Registre national des entreprises (RNE) sous le numéro SIREN 830 567 111.' : 'Registered with the French National Business Register (RNE) under SIREN 830 567 111.' }}<br />
        Contact: <a href="mailto:hello@vince.works">hello@vince.works</a>
      </p>
    </section>

    <section>
      <h2>02 — {{ fr ? 'Hébergement' : 'Hosting' }}</h2>
      <p>Netlify, Inc.<br />101 2nd Street<br />San Francisco, CA 94105, {{ fr ? 'États-Unis' : 'United States' }}.</p>
      <p><a href="https://www.netlify.com/legal/terms-of-use/" target="_blank" rel="noopener noreferrer">{{ fr ? 'Coordonnées et informations légales de Netlify' : 'Netlify contact details and legal information' }} ↗</a><br />
        <a href="tel:+14153233482">+1 415 323 3482</a><br />
        <a href="mailto:support@netlify.com">support@netlify.com</a>
      </p>
    </section>

    <section>
      <h2>03 — {{ fr ? 'Cookies et données personnelles' : 'Cookies & personal data' }}</h2>
      <p>{{ fr ? 'Ce site ne dépose aucun cookie et n’utilise ni traceurs publicitaires ni outils de mesure d’audience. Il ne propose ni compte, ni formulaire, ni newsletter.' : 'This website does not set cookies or use advertising trackers or audience analytics. It has no user accounts, forms or newsletter.' }}</p>
      <p>{{ fr ? 'Si vous me contactez par e-mail, votre adresse et les informations transmises servent uniquement à traiter votre demande, sur la base de mon intérêt légitime à y répondre. Ces échanges sont destinés à l’éditeur et conservés le temps nécessaire à leur traitement, sauf obligation légale de conservation.' : 'If you contact me by email, your address and the information you share are used solely to handle your enquiry, based on the legitimate interest in responding to requests. These exchanges are intended for the publisher and retained for as long as needed to handle them, unless a legal retention obligation applies.' }}</p>
      <p>{{ fr ? 'L’hébergeur peut traiter des données techniques de connexion, dont les adresses IP, pour fournir et sécuriser le site. Netlify est basé aux États-Unis. Ses pratiques et garanties sont décrites dans sa' : 'The hosting provider may process technical connection data, including IP addresses, to deliver and secure the website. Netlify is based in the United States. See its' }}
        <a href="https://www.netlify.com/privacy/" target="_blank" rel="noopener noreferrer">{{ fr ? 'politique de confidentialité' : 'privacy policy' }} ↗</a>{{ fr ? '.' : ' for its practices and safeguards.' }}</p>
      <p>{{ fr ? 'Pour exercer vos droits d’accès, de rectification, d’effacement ou d’opposition, écrivez à' : 'To exercise your rights of access, rectification, erasure or objection, email' }}
        <a href="mailto:hello@vince.works">hello@vince.works</a>{{ fr ? '. Vous pouvez aussi déposer une réclamation auprès de la' : '. You may also lodge a complaint with the' }}
        <a href="https://www.cnil.fr/fr/plaintes" target="_blank" rel="noopener noreferrer">{{ fr ? 'CNIL' : 'CNIL, the French data protection authority' }} ↗</a>.</p>
    </section>

    <section>
      <h2>04 — {{ fr ? 'Contenus et liens' : 'Content & links' }}</h2>
      <p>{{ fr ? 'Les créations, textes et graphismes restent la propriété de leurs auteurs respectifs. Contactez l’éditeur avant toute réutilisation, sauf si une licence ou la loi l’autorise déjà.' : 'Creative work, text and graphics remain the property of their respective authors. Please contact the publisher before reusing them, unless reuse is already permitted by a licence or by law.' }}</p>
      <p>{{ fr ? 'Les liens externes, notamment vers Instagram, mènent à des sites indépendants qui appliquent leurs propres politiques de confidentialité. Aucun contenu Instagram n’est intégré à cette page.' : 'External links, including those to Instagram, open independent websites with their own privacy policies. No Instagram content is embedded on this page.' }}</p>
    </section>

    <section>
      <h2>05 — {{ fr ? 'Crédits' : 'Credits' }}</h2>
      <p>{{ fr ? 'Direction artistique : vince.works. Les licences et crédits techniques figurent dans le code source du projet.' : 'Art direction: vince.works. Licences and technical credits are preserved in the project source.' }}</p>
    </section>

    <NuxtLink class="back-home link-button" :to="localizedPath(locale)">
      {{ fr ? 'RETOUR À L’ACCUEIL' : 'BACK HOME' }} <span class="link-button-arrow" aria-hidden="true">↗</span>
    </NuxtLink>
  </ContentPanel>
</template>

<script setup>
const props = defineProps({ locale: { type: String, default: 'fr' } });
const fr = computed(() => props.locale === 'fr');
</script>

<style scoped>
#legal-title { text-align: center; white-space: normal; }
#legal :deep(h2) { white-space: normal; }
</style>
