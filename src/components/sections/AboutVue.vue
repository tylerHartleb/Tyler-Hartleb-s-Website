<template>
    <div class="about-section" id="about">
        <h2 class="heading-title about-section__title" v-html="'About me'" />
        <p class="about-section__text">
            I’m Tyler Hartleb, an intermediate software developer at WestJet. I build payment features with TypeScript and Vue.js and use mutation testing to check whether our tests catch bugs. I also build AI agents and reusable skills to help developers prototype web features. I earned my honours degree in computer science at the University of Calgary, where I studied how people solve problems together in virtual reality.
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