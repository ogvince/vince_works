<template>
  <div id="vince_works">
    <NuxtPage />
  </div>
</template>
<style>
:root {
  --panel-width: min(440px, calc(100% - 20px));
  --panel-height: 60px;
  --panel-radius: 5px;
  --panel-paper: #f2f2f2;
}

.site-cartouche {
  position: fixed;
  left: 50%;
  bottom: calc(10px + env(safe-area-inset-bottom, 0px));
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  justify-content: center;
  width: var(--panel-width);
  min-height: var(--panel-height);
  padding: 10px 14px;
  border-radius: var(--panel-radius);
  background: var(--panel-paper);
  color: #000;
  text-align: center;
}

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
  color: black;
  text-decoration: none;
}

</style>
