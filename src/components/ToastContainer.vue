<script setup>
import { useToast } from '@/composables/useToast'

const { toasts, removeToast } = useToast()
</script>

<template>
  <Teleport to="body">
    <div class="toast-container">
      <TransitionGroup name="toast-list" tag="div">
        <div
          v-for="toast in toasts"
          :key="toast.id"
          class="toast"
          :class="`toast--${toast.type}`"
          @click="removeToast(toast.id)"
        >
          <span class="toast-dot"></span>
          <p class="toast-message">{{ toast.message }}</p>
        </div>
      </TransitionGroup>
    </div>
  </Teleport>
</template>

<style scoped>
.toast-container {
  position: fixed;
  bottom: calc(max(90px, env(safe-area-inset-bottom)) + 16px);
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  gap: 10px;
  align-items: center;
  z-index: 9999;
  pointer-events: none;
  padding: 0 16px;
  width: 100%;
}

.toast {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 14px;
  border-radius: var(--radius-pill);
  background: radial-gradient(circle at top, rgba(var(--primary-rgb), 0.2), transparent 74%), rgba(13, 36, 23, 0.94);
  border: 1px solid rgba(var(--primary-rgb), 0.68);
  color: var(--text-light);
  backdrop-filter: blur(18px);
  box-shadow: 0 16px 52px rgba(0, 0, 0, 0.56);
  pointer-events: auto;
  cursor: pointer;
  max-width: min(92vw, 320px);
  text-align: center;
}

.toast--error {
  border-color: rgba(255, 138, 128, 0.8);
  background: radial-gradient(circle at top, rgba(255, 138, 128, 0.26), transparent 72%), rgba(38, 12, 10, 0.96);
}

.toast-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--primary);
  box-shadow: 0 0 0 6px rgba(var(--primary-rgb), 0.14);
  flex-shrink: 0;
}

.toast--error .toast-dot {
  background: #ff8a80;
  box-shadow: 0 0 0 6px rgba(255, 138, 128, 0.16);
}

.toast-message {
  font-weight: 600;
  font-size: 0.96rem;
  line-height: 1.6;
}

.toast-list-enter-active,
.toast-list-leave-active {
  transition: all 0.28s ease;
}

.toast-list-enter-from {
  opacity: 0;
  transform: translateY(14px) scale(0.98);
}

.toast-list-leave-to {
  opacity: 0;
  transform: translateY(-10px) scale(0.98);
}

.toast-list-move {
  transition: transform 0.28s ease;
}

@media (min-width: 640px) {
  .toast-container {
    bottom: calc(max(110px, env(safe-area-inset-bottom)) + 18px);
  }

  .toast {
    padding: 10px 20px;
  }

  .toast-message {
    font-size: 0.98rem;
    white-space: nowrap;
  }
}
</style>
