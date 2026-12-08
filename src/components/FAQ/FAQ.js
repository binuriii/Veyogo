import { ref } from 'vue';
import { faqs } from '../../data/content.js';
export const componentProps = { items: { type: Array, default: () => faqs }, heading: { type: String, default: 'Good questions. Clear answers.' } };
export function useFAQ() {
    const active = ref(0);
    return { active };
}
