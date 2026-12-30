<template>
  <section
    id="experiencias"
    class="relative z-10 md:h-dvh md:min-h-dvh"
  >
    <div class="mx-auto flex max-w-(--spacing-container-max) flex-col justify-center px-5 py-6 md:h-full md:min-h-0 md:px-16 md:py-6">
      <UIGrid class="min-h-0 flex-1 md:grid-rows-[auto_minmax(0,1fr)]">
        <UIGridCell
          patterned
          class="flex flex-col gap-2"
        >
          <UIGridLabel data-reveal>
            {{ t('experience.eyebrow') }}
          </UIGridLabel>
          <h2
            data-reveal
            class="text-headline-md text-on-surface"
          >
            {{ t('experience.heading') }}
          </h2>
        </UIGridCell>

        <ul class="col-span-12 flex flex-col md:grid md:min-h-0 md:grid-cols-12 md:grid-rows-[auto_1fr_auto_auto_auto_1fr_auto_auto]">
          <li
            v-for="experience in experiences"
            :key="experience.role + experience.company"
            data-reveal-card
            class="flex md:contents"
          >
            <ExperienceCard
              :experience="experience"
              :span="6"
              class="flex-1"
            />
          </li>
        </ul>
      </UIGrid>
    </div>
  </section>
</template>

<script setup lang="ts">
interface ExperienceTag {
  name: string
  icon: string
}

interface ExperienceMeta {
  company: string
  period: string
  tags: ExperienceTag[]
}

const { t } = useI18n()
useSectionHeaderReveal('experiencias')
useCardsReveal('experiencias')

const experienceMeta: ExperienceMeta[] = [
  {
    company: 'Grupo Portfolio',
    period: '2026 — Presente',
    tags: [icons.kotlin, icons.java, icons.quarkus, icons.angular, icons.oracle]
  },
  {
    company: 'Defsafe/Skill5',
    period: '2024 — 2026',
    tags: [icons.vue, icons.nuxt3, icons.nodejs, icons.typescript, icons.aws]
  },
  {
    company: 'Fido',
    period: '2023 — 2024',
    tags: [icons.react, icons.reactNative, icons.typescript, icons.redux]
  },
  {
    company: 'Instituto Dom Barreto',
    period: '2019 — 2023',
    tags: [icons.python, icons.djangoRest, icons.javascript, icons.postgresql, icons.html, icons.css]
  }
]

const experiences = computed(() => experienceMeta.map((meta, index) => ({
  ...meta,
  role: t(`experience.items.${index}.role`),
  description: t(`experience.items.${index}.description`)
})))
</script>
