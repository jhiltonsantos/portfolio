<template>
  <section
    id="hero"
    class="relative min-h-dvh overflow-hidden md:h-dvh"
  >
    <div class="mx-auto flex min-h-dvh max-w-(--spacing-container-max) flex-col px-5 py-6 md:h-full md:min-h-0 md:px-16 md:py-6">
      <UIGrid class="min-h-0 flex-1 md:grid-rows-[auto_auto_auto_minmax(0,1fr)_auto]">
        <UILayoutHeader cta />

        <UIGridCell class="@container overflow-hidden">
          <h1 class="text-[12.5cqw] leading-[0.9] font-medium tracking-[-0.02em] whitespace-nowrap uppercase text-on-surface md:text-[min(12.5cqw,18vh)] md:font-bold md:tracking-[-0.02em] [word-spacing:0.12em]">
            Hilton Santos
          </h1>
        </UIGridCell>

        <UIGridCell
          :span="5"
          class="flex flex-col justify-between gap-8 md:row-span-2"
        >
          <div class="flex flex-wrap items-center justify-between gap-2">
            <UIGridLabel>{{ t('hero.intro') }}</UIGridLabel>
            <UIGridLabel>{{ t('hero.location') }}</UIGridLabel>
          </div>

          <HeroRoleCallout />
        </UIGridCell>

        <UIGridCell
          :span="7"
          data-reveal-card
        >
          <p class="text-body-lg text-balance text-on-surface-variant 2xl:text-xl">
            {{ t('hero.bio') }}
          </p>
        </UIGridCell>

        <UIGridCell
          :span="7"
          class="flex flex-col gap-6 md:flex-row md:items-end"
        >
          <div class="flex flex-col gap-3">
            <div
              v-for="(row, index) in stackRows"
              :key="index"
              data-reveal-card
            >
              <div class="flex gap-4">
                <UTooltip
                  v-for="tech in row"
                  :key="tech.name"
                  :text="tech.name"
                  :delay-duration="0"
                  :content="{ side: 'top' }"
                >
                  <span class="flex size-6 cursor-default text-primary transition-[scale,filter] duration-200 ease-out hover:scale-125 hover:drop-shadow-glow-primary">
                    <UIcon
                      :name="tech.icon"
                      class="size-full"
                    />
                  </span>
                </UTooltip>
              </div>
            </div>
          </div>

          <button
            type="button"
            class="relative -mx-4 -mb-4 flex h-16 items-end gap-2 whitespace-nowrap bg-primary p-4 text-body-md font-medium lowercase text-on-primary transition-[background-color,box-shadow] hover:z-10 hover:bg-primary-fixed hover:shadow-glow-primary-strong focus-visible:outline-2 focus-visible:outline-primary md:mx-0 md:-mb-(--spacing-cell) md:-mr-(--spacing-cell) md:ml-auto md:h-24 md:w-44 md:self-end"
            @click="store.goToId('projetos')"
          >
            {{ t('hero.cta') }}
            <UIcon
              :name="uiIcons.arrowUpRight"
              class="size-5"
            />
          </button>
        </UIGridCell>

        <UIGridCell class="relative flex h-16 items-end overflow-hidden md:h-20">
          <div
            class="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgb(255_255_255/0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.06)_1px,transparent_1px)] bg-size-[24px_24px] mask-[linear-gradient(to_bottom,black,transparent)]"
          />
          <UIGridLabel class="relative">
            {{ t('hero.scrollHint') }}
          </UIGridLabel>
        </UIGridCell>
      </UIGrid>
    </div>
  </section>
</template>

<script setup lang="ts">
const { t } = useI18n()
const store = useNavigationStore()
// Same diagonal as the arrow in HeroRoleCallout.
useCardsReveal('hero', { from: { x: -28, y: 28 }, replay: 'both' })

const stackRows = [
  [
    icons.javascript,
    icons.typescript,
    icons.react,
    icons.nextjs,
    icons.vue,
    icons.nuxt,
    icons.angular,
    icons.nodejs
  ],
  [
    icons.python,
    icons.fastapi,
    icons.django,
    icons.java,
    icons.kotlin,
    icons.docker,
    icons.kubernetes,
    icons.aws
  ]
]
</script>
