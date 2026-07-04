<script setup lang="ts">
withDefaults(
  defineProps<{
    label: string
    radius?: number
    rounded?: boolean
  }>(),
  {
    radius: 12,
    rounded: true,
  }
)
</script>

<template>
  <div
    class="image-placeholder"
    :style="{ borderRadius: rounded ? `${radius}px` : '0' }"
  >
    <span class="image-placeholder__label">{{ label }}</span>
  </div>
</template>

<style scoped>
.image-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 12px;
  text-align: center;
  background-color: #eef0f3;
  background-image: repeating-linear-gradient(
    135deg,
    rgba(15, 37, 64, 0.05),
    rgba(15, 37, 64, 0.05) 10px,
    rgba(15, 37, 64, 0.09) 10px,
    rgba(15, 37, 64, 0.09) 20px
  );
  border: 1px solid #e2e5ea;
}

.image-placeholder__label {
  font-family: 'Courier New', ui-monospace, monospace;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.01em;
  color: #6b7280;
}
</style>
