export const item = {
    "group": "Catalogue",
    "slug": "bulk-parts-import",
    "name": "Bulk import and export",
    "title": "Load thousands of parts from one spreadsheet",
    "description": "Download the template, fill in your makes, models, categories, parts and fitment, and upload it. The system checks the file and reports errors before saving.",
    "points": [
        "Import by CSV or Excel using a ready template",
        "Bulk image upload by ZIP file or image link",
        "Error report with the exact row and problem",
        "Bulk edit of prices, stock and status",
        "Export the full catalogue at any time"
    ],
    "planned": true
};
export const page = {
    "path": "/spare-parts-website/bulk-parts-import",
    "kind": "feature",
    "product": "parts",
    "title": item.title,
    "description": item.description,
    item
};
