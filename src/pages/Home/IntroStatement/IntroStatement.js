import { ref, onMounted, onBeforeUnmount } from 'vue';
import vehicleImage from '../../../assets/HomePage/HeroSection/hero-showroom.webp';

export const introContent = {
  text: 'Bring your automotive business online with a website that helps you manage stock, connect with buyers and grow sales.',
  vehicleImage,
};

// Inline visual elements are decorative and do not change the spoken sentence.
export const introWords = introContent.text.split(' ').flatMap((word) => {
  const items = [{ type: 'word', text: word }];

  if (word === 'business') {
    items.push({ type: 'photo' });
  }

  if (word === 'buyers') {
    items.push({ type: 'icon' });
  }

  return items;
});

export function useIntroStatement() {
  const statement = ref(null);
  const isReady = ref(false);
  const isVisible = ref(false);

  let observer;
  let motion;

  function reveal() {
    isVisible.value = true;
    observer?.disconnect();
  }

  function handleMotionChange(event) {
    if (event.matches) reveal();
  }

  onMounted(() => {
    motion = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (motion.matches || !('IntersectionObserver' in window) || !statement.value) {
      reveal();
      return;
    }

    isReady.value = true;

    observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) reveal();
    }, {
      threshold: 0.18,
    });

    observer.observe(statement.value);
    motion.addEventListener('change', handleMotionChange);
  });

  onBeforeUnmount(() => {
    observer?.disconnect();
    motion?.removeEventListener('change', handleMotionChange);
  });

  return { statement, isReady, isVisible };
}
