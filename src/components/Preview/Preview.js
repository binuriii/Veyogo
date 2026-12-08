import { computed, ref, watch, useId } from 'vue';
import car from '../../assets/shared/car.svg';
export const componentProps = {
    type: { type: String, default: 'car' }, mode: { type: String, default: 'dashboard' }, feature: { type: String, default: '' }
};
export function usePreview(props) {
    const graphId = useId();
    const tab = ref(0);
    watch(() => props.type, () => tab.value = 0);
    const labels = computed(() => props.type === 'parts' ? ['Catalogue', 'Stock', 'Inquiries'] : props.type === 'market' ? ['Marketplace', 'Dealers', 'Listings'] : ['Inventory', 'Inquiries', 'Analytics']);
    const rows = computed(() => props.type === 'parts' ? [['Brake disc', 'BR-102', 'In stock'], ['Oil filter', 'OF-201', 'In stock'], ['Air filter', 'AF-305', 'Low stock']] : props.type === 'market' ? [['Demo Motors', 'Dealer account', 'Active'], ['North Auto', 'Dealer account', 'Active'], ['Urban Vehicles', 'Private seller', 'Pending']] : [['Toyota Corolla', '2022 · Hybrid', 'Available'], ['Honda Civic', '2023 · Petrol', 'Available'], ['Nissan X-Trail', '2021 · Hybrid', 'Reserved']]);
    const values = computed(() => props.type === 'parts' ? ['248', '36', '12'] : props.type === 'market' ? ['124', '18', '36'] : ['128', '24', '16']);
    return {
        graphId, tab, labels, rows, values
    };
}
