import { computed, reactive, ref } from 'vue';
import { useRoute } from 'vue-router';
import { products } from '../../data/content.js';
export const componentProps = { kind: String };
export function useLeadForm(props) {
    const route = useRoute();
    const data = reactive({
        product: products.some(p => p.id === route.query.product) ? route.query.product : '', name: '', email: '', phone: '', business: '', message: '', date: '', time: '', password: ''
    });
    const submitted = ref(false);
    const today = new Date().toLocaleDateString('en-CA');
    const isLogin = computed(() => props.kind === 'login');
    const isDemo = computed(() => props.kind === 'book-a-demo');
    function submit() { submitted.value = true; data.password = ''; }
    return {
        data, submitted, today, isLogin, isDemo, submit
    };
}
