<template>
  <ContentPanel id="about" labelledby="about-title">
    <div class="about-top">
      <img src="/images/svg/vince.works_head-logo.svg" class="head" alt="vince.works — geometric head with construction lines" width="1872" height="1872" />
      <h1 id="about-title" tabindex="-1">DIGITAL IDEAS &amp; PHYSICAL THINGS</h1>
    </div>

    <section>
      <p>I'm Vince. Former web developer and project manager. Still designing, printing and experimenting.</p>
    </section>

    <section>
      <h2>What I make</h2>
      <p>Visual identities, clothing, stickers, motion and creative code. A playground that moves between screens, paper and fabric.</p>
      <p>Alongside my full-time job, I'm building a screen printing workshop and looking for meaningful creative collaborations.</p>
    </section>

    <section>
      <h2>Selected teams & collaborations</h2>
      <ul class="teams">
        <li v-for="team in teams" :key="team.url">
          <span>{{ team.role }}</span>
          <a :href="team.url" target="_blank" rel="noopener noreferrer">{{ team.name }} ↗</a>
        </li>
      </ul>
    </section>

    <section>
      <h2>Let's make something</h2>
      <p>Artistic, bold, experimental? Let's talk.</p>
      <a class="about-contact" href="mailto:hello@vince.works">hello@vince.works ↗</a>
    </section>

    <NuxtLink class="back-home" to="/">← BACK HOME</NuxtLink>
  </ContentPanel>
</template>

<script setup>
const teams = [
  { role: 'Motion design', name: '@mamafestival', url: 'https://www.instagram.com/mamamusicandconvention/' },
  { role: 'Art direction + dev', name: '@madandwomen', url: 'https://www.instagram.com/madandwomen/' },
  { role: 'Development', name: '@nemaprod', url: 'https://www.instagram.com/nemaprod/' },
  { role: 'Development', name: '@applecore', url: 'https://www.instagram.com/applecore/' },
  { role: 'Project management', name: '@adveris', url: 'https://www.instagram.com/adveris_paris/' },
  { role: 'Development', name: '@neueweb', url: 'https://www.instagram.com/neueweb/' },
  { role: 'Art direction + dev', name: '@bleumercure', url: 'https://www.instagram.com/bleu.mercure/' },
  { role: 'Content creation', name: '@clairobscure', url: 'https://www.instagram.com/clair0bscure_/' },
];
</script>

<style scoped>
.about-top {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 26px;
}
.head {
  display: block;
  width: 100%;
  max-width: 100%;
  height: auto;
}
#about-title {
  font-size: min(var(--text-title), 4.6vw);
  text-align: center;
}
.teams { list-style: none; margin: 0; padding: 0; }
.teams li {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 8px 16px;
  padding: 10px 0;
  border-top: 1px solid rgb(255 255 255 / 22%);
  font-size: var(--text-small);
}
.teams span { color: #c2c2c2; }
.about-contact {
  font-family: 'Lausanne 500', sans-serif;
  font-size: var(--text-lead);
  letter-spacing: -0.035em;
}
@media (max-width: 370px) {
  .teams li { grid-template-columns: 1fr; gap: 2px; }
}
</style>
