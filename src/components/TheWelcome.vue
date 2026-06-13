<script setup lang="ts">
import WelcomeItem from './WelcomeItem.vue'
import DocumentationIcon from './icons/IconDocumentation.vue'
import ToolingIcon from './icons/IconTooling.vue'
import EcosystemIcon from './icons/IconEcosystem.vue'
import CommunityIcon from './icons/IconCommunity.vue'
import SupportIcon from './icons/IconSupport.vue'

const openReadmeInEditor = () => fetch('/__open-in-editor?file=README.md')
</script>

<template>
  <div class="space-y-6 p-4 max-w-3xl mx-auto">
    <!-- Первый блок -->
    <WelcomeItem>
      <template #icon>
        <DocumentationIcon />
      </template>
      <h1 class=" text-xl font-bold mb-2">Documentation</h1>
      <p class="mb-2">
        Vue’s
        <a href="https://vuejs.org/" target="_blank" rel="noopener" class="text-blue-600 underline hover:opacity-75">official documentation</a>
        provides you with all information you need to get started.
      </p>
    </WelcomeItem>

    <!-- Второй блок -->
    <WelcomeItem>
      <template #icon>
        <ToolingIcon />
      </template>
      <h2 class="text-xl font-semibold mb-2">Tooling</h2>
      <p class="mb-2">
        This project is served and bundled with
        <a href="https://vite.dev/guide/features.html" target="_blank" rel="noopener" class="text-blue-600 underline hover:opacity-75">Vite</a>.
        The recommended IDE setup is
        <a href="https://code.visualstudio.com/" target="_blank" rel="noopener" class="text-blue-600 underline hover:opacity-75">VSCode</a>
        + <a href="https://github.com/vuejs/language-tools" target="_blank" rel="noopener" class="text-blue-600 underline hover:opacity-75">Vue - Official</a>.
        If you need to test your components and web pages, check out
        <a href="https://vitest.dev/" target="_blank" rel="noopener" class="text-blue-600 underline hover:opacity-75">Vitest</a> and
        <a href="https://www.cypress.io/" target="_blank" rel="noopener" class="text-blue-600 underline hover:opacity-75">Cypress</a> /
        <a href="https://playwright.dev/" target="_blank" rel="noopener" class="text-blue-600 underline hover:opacity-75">Playwright</a>.
      </p>
      <p class="mb-2">
        More instructions are available in
        <a href="javascript:void(0)" @click="openReadmeInEditor" class="text-blue-600 underline hover:opacity-75"><code>README.md</code></a>.
      </p>
    </WelcomeItem>

    <!-- Третий блок -->
    <WelcomeItem>
      <template #icon>
        <EcosystemIcon />
      </template>
      <h2 class="text-xl font-semibold mb-2">Ecosystem</h2>
      <p class="mb-2">
        Get official tools and libraries for your project:
        <a href="https://pinia.vuejs.org/" target="_blank" rel="noopener" class="text-blue-600 underline hover:opacity-75">Pinia</a>,
        <a href="https://router.vuejs.org/" target="_blank" rel="noopener" class="text-blue-600 underline hover:opacity-75">Vue Router</a>,
        <a href="https://test-utils.vuejs.org/" target="_blank" rel="noopener" class="text-blue-600 underline hover:opacity-75">Vue Test Utils</a>, and
        <a href="https://github.com/vuejs/devtools" target="_blank" rel="noopener" class="text-blue-600 underline hover:opacity-75">Vue Dev Tools</a>.
        If you need more resources, we suggest paying
        <a href="https://github.com/vuejs/awesome-vue" target="_blank" rel="noopener" class="text-blue-600 underline hover:opacity-75">Awesome Vue</a>
        a visit.
      </p>
    </WelcomeItem>

    <!-- Четвертый блок -->
    <WelcomeItem>
      <template #icon>
        <CommunityIcon />
      </template>
      <h2 class="text-xl font-semibold mb-2">Community</h2>
      <p class="mb-2">
        Got stuck? Ask your question on
        <a href="https://chat.vuejs.org" target="_blank" rel="noopener" class="text-blue-600 underline hover:opacity-75">Vue Land</a>
        (our official Discord server), or
        <a href="https://stackoverflow.com/questions/tagged/vue.js" target="_blank" rel="noopener" class="text-blue-600 underline hover:opacity-75">StackOverflow</a>.
        You should also follow the official
        <a href="https://bsky.app/profile/vuejs.org" target="_blank" rel="noopener" class="text-blue-600 underline hover:opacity-75">@vuejs.org</a>
        Bluesky account or the
        <a href="https://x.com/vuejs" target="_blank" rel="noopener" class="text-blue-600 underline hover:opacity-75">@vuejs</a>
        X account for latest news in the Vue world.
      </p>
    </WelcomeItem>

    <!-- Пятый блок -->
    <WelcomeItem>
      <template #icon>
        <SupportIcon />
      </template>
      <h2 class="text-xl font-semibold mb-2">Support Vue</h2>
      <p>
        As an independent project, Vue relies on community backing for its sustainability. You can help
        us by
        <a href="https://vuejs.org/sponsor/" target="_blank" rel="noopener" class="text-blue-600 underline hover:opacity-75">becoming a sponsor</a>.
      </p>
    </WelcomeItem>
  </div>
</template>