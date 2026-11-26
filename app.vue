<template>
<!-- Welcome to my website - hello@vince.works -->
  <div id="vince_works">
    <NuxtPage />
  </div>
</template>



<style lang="scss">
* {
  -webkit-user-select: none; /* Safari */
  -ms-user-select: none; /* IE 10 and IE 11 */
  user-select: none; /* Standard syntax */
  box-sizing: border-box;
}

body {
  margin: 0;
  background: #000;
}
@font-face {
  font-family: "Lausanne 500";
  src: url("/assets/fonts/Lausanne-500.woff2") format("woff2");
  font-weight: 500;
  font-style: normal;
  font-display: swap;
}

@font-face {
  font-family: "Lausanne 300";
  src: url("/assets/fonts/Lausanne-300.woff2") format("woff2");
  font-weight: 300;
  font-style: normal;
  font-display: swap;
}
a, a:visited, a:focus {
  color:black;
  text-decoration: none;
}

.page-enter-active,
.page-leave-active {
  transition: all 0.4s;
}
.page-enter-from,
.page-leave-to {
  opacity: 0;
  filter: blur(1rem);
}

</style>
