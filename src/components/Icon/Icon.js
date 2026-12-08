export const componentProps = { name: { type: String, default: 'arrow' }, size: { type: Number, default: 22 } };
export function useIcon() {
    const paths = {
        arrow: 'M5 12h14m-6-6 6 6-6 6', up: 'M7 17 17 7M7 7h10v10', chevron: 'm6 9 6 6 6-6', check: 'm5 12 4 4L19 6', car: 'M5 17H3v-5l2-2 2-5h10l2 5 2 2v5h-2m-14 0h14M5 17v2m14-2v2M5 13h2m10 0h2M6 10h12', grid: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z', parts: 'm12 3 3 3 4 1 2 5-2 5-4 1-3 3-3-3-4-1-2-5 2-5 4-1zM9 12a3 3 0 1 0 6 0 3 3 0 0 0-6 0', globe: 'M12 22A10 10 0 1 0 12 2a10 10 0 0 0 0 20ZM2 12h20M12 2a17 17 0 0 1 0 20 17 17 0 0 1 0-20', users: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m20 0v-2a4 4 0 0 0-3-4M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8m8-8a4 4 0 0 1 0 8', file: 'M6 3h9l4 4v14H6zM14 3v5h5M9 12h7m-7 4h7', chart: 'M3 3v18h18M7 16l4-5 4 2 5-7', chat: 'M21 11a9 9 0 0 1-9 9H3l2-5a9 9 0 1 1 16-4Z', calendar: 'M3 6h18v15H3zM7 3v6m10-6v6M3 11h18', server: 'M3 4h18v6H3zM3 14h18v6H3zM7 7h1m-1 10h1', layout: 'M3 4h18v16H3zM3 9h18m-12 0v11', support: 'M3 13v-2a9 9 0 0 1 18 0v2m-18 0h4v6H3zm14 0h4v6h-4zm4 6v2h-6', search: 'M10 17a7 7 0 1 0 0-14 7 7 0 0 0 0 14m5-2 6 6', menu: 'M3 6h18M3 12h18M3 18h18', close: 'm6 6 12 12M18 6 6 18', plus: 'M12 5v14M5 12h14', minus: 'M5 12h14', lock: 'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3', mail: 'M3 5h18v14H3zM3 6l9 7 9-7'
    };
    return { paths };
}
