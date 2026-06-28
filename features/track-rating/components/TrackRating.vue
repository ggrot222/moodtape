<template>
  <div class="track-rating">
    <span class="rating-label">
      Rating / Оценка
    </span>
    <div class="stars-row">
      <button
        v-for="star in 5"
        :key="star"
        type="button"
        @click="rate(star)"
        @mouseenter="hoverState = star"
        @mouseleave="hoverState = 0"
        class="star-btn"
      >
        <StarIcon
          :class="['star-svg', { filled: star <= (hoverState || model || 0) }]"
        />
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { Star as StarIcon } from 'lucide-vue-next';

const model = defineModel<number>({ default: 0 });
const hoverState = ref(0);

const rate = (value: number) => {
  model.value = value;
};
</script>

<style scoped lang="scss">
.track-rating {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.rating-label {
  font-size: 10px;
  font-weight: 700;
  text-transform: uppercase;
  color: var(--text-secondary);
  font-family: var(--font-mono);
  letter-spacing: 0.05em;
}

.stars-row {
  display: flex;
  align-items: center;
  gap: 6px;
}

.star-btn {
  background: none;
  border: none;
  padding: 0;
  cursor: pointer;
  transition: transform 0.15s ease;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    transform: scale(1.1);
  }
}

.star-svg {
  width: 28px;
  height: 28px;
  color: rgba(255, 255, 255, 0.05);
  fill: rgba(0, 0, 0, 0.2);
  transition: all 0.15s ease;

  &.filled {
    color: #fbbf24;
    fill: #fbbf24;
    filter: drop-shadow(0 0 4px rgba(245, 158, 11, 0.2));
  }
}
</style>

