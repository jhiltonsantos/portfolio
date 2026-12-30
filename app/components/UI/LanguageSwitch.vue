<template>
  <div class="flex flex-row items-center gap-3">
    <button
      v-for="option in options"
      :key="option.code"
      type="button"
      class="group flex size-6 items-center justify-center rounded-md focus-visible:outline-2 focus-visible:outline-primary"
      :aria-label="option.label"
      :aria-pressed="locale === option.code"
      @click="setLocale(option.code)"
    >
      <!-- 4:3 like the flags, so the green tint has exactly their shape. -->
      <span
        class="isolate flex h-4.5 w-6 overflow-hidden transition-[background-color,opacity,box-shadow] group-hover:bg-primary group-hover:opacity-100 group-hover:shadow-glow-primary-strong group-focus-visible:bg-primary group-focus-visible:opacity-100"
        :class="locale === option.code ? 'bg-primary' : 'opacity-40'"
      >
        <UIcon
          :name="option.icon"
          class="size-full mix-blend-multiply grayscale"
        />
      </span>
    </button>
  </div>
</template>

<script setup lang="ts">
const { locale, setLocale } = useI18n()

const options = [
  { code: 'en' as const, label: 'English', icon: uiIcons.flagUk },
  { code: 'pt' as const, label: 'Português', icon: uiIcons.flagBr }
]
</script>
