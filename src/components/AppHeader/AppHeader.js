import { ref, watch, onMounted, onBeforeUnmount } from 'vue';
import { useRoute } from 'vue-router';
import { products, resources, productPath } from '../../data/content.js';
import logo from '../../assets/header/veyogo-logo.png';
export function useAppHeader() {
    const route = useRoute(), open = ref(''), mobile = ref(false), header = ref(null);
    function close() { open.value = ''; mobile.value = false; }
    function toggle(v) { open.value = open.value === v ? '' : v; }
    function outside(e) { if (!header.value?.contains(e.target))
        close(); }
    function esc(e) { if (e.key === 'Escape')
        close(); }
    watch(() => route.fullPath, close);
    onMounted(() => { document.addEventListener('pointerdown', outside); document.addEventListener('keydown', esc); });
    onBeforeUnmount(() => { document.removeEventListener('pointerdown', outside); document.removeEventListener('keydown', esc); });
    return {
        route, open, mobile, header, close, toggle
    };
}
