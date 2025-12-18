# **App Name**: StakBlitz Connector

## Core Features:

- CSV Data Download and Parsing: Automatically download the CSV from the provided Google Drive link, parse the data, and use it as a product database.
- Refresh CSV: Button to manually refresh the CSV data to reflect updated inventory.
- Product Display: Display all products from the CSV in a searchable and filterable table/grid.
- Product Detail View: Display detailed information about a selected product, including images and specifications.
- Combo Creation: Allow users to select multiple products and add them to a combo. Selected items are displayed in a right panel.
- Final Listing Details Generation: Upon 'finalise' button click, generate the necessary fields for creating a product listing on Smartbiz.amazon.in, formatted for easy copy-pasting. Fields include product name, description, MRP, selling price, business category, product category, quantity, custom SKU, HSN code, features (color, size), and SEO information. This feature involves reasoning with a tool that provides options for different layouts and suggestions based on selected product details to help finalize the listing description.
- Combo Management: Allow users to save, edit, and delete created combos using Firestore. Update inventory for each item in the combo, and flag the product & combo in red if inventory goes below 10.
- Data Export: Provide an easy way to copy the finalized listing details for each combo.

## Style Guidelines:

- Primary color: Deep teal (#008080), evoking feelings of trust and reliability.
- Background color: Light grayish-blue (#D8E2E3), providing a clean and professional backdrop.
- Accent color: Coral pink (#FF8360), used for the finalize button and interactive elements, creating a warm contrast.
- Body text and headlines: 'Inter', a sans-serif font, providing a clean and neutral look appropriate to product listings
- Code snippets will use 'Source Code Pro' font (monospace).
- Simple, professional icons to represent actions (edit, delete, copy). Icons will be primarily monochromatic, using the teal primary color.
- Clear and organized layout with a prominent product display area and a right sidebar for combo selection and management.
- Subtle transitions and animations when adding/removing products from the combo, and when generating listing details.