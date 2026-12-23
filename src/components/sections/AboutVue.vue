<template>
    <div class="about-section" id="about">
        <h2 class="heading-title about-section__title" v-html="'About me'" />
        <p class="about-section__text">
            I'm Tyler Hartleb, an Intermediate Software Developer at WestJet. I build responsive, reliable web applications with modern JavaScript frameworks, including PCI-compliant payment experiences in TypeScript and Vue.js. I also use AI tools such as GitHub Copilot and Claude, and write AI agents and agent skills to streamline development. I hold an Honours degree in Computer Science from the University of Calgary.
        </p>
        <a class="button-primary" aria-label="(Opens in a new tab)" :href="resume" target="_blank" v-html="'Resume'" />
    </div>
</template>

<script setup>
    import resume from '@/assets/files/resume.pdf'
</script>

<style lang="scss">

    .about-section {
        margin-bottom: 8rem;
    }

    .about-section__text {
        margin-bottom: 2rem;
    }

</style>