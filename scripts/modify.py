import re

fpath = "d:/ClineDesktop/Cline/portfolio/portfolio/src/data/portfolio.js"
with open(fpath, "r", encoding="utf-8") as f:
    content = f.read()

# Find the position of the last '];' in the file
# Insert new projects before it
new_projects = """  {
    id: 'tommy-chong-cbd',
    title: "Tommy Chong's CBD",
    kind: 'Client website',
    image: '/media/projects/screenshot-11.png',
    tagline: 'Full-stack WordPress/WooCommerce development with Shopify sync',
    highlights: [
      'Created custom WooCommerce product templates',
      'Updated WooCommerce product pricing and details across catalog',
      'Implemented custom scripts for Shopify -> WooCommerce data sync',
      'Custom HTML/CSS integration within Elementor page builder'
    ],
    tags: ['WordPress', 'WooCommerce', 'Shopify', 'PHP / MySQL', 'CSS', 'Elementor', 'JavaScript', 'Graphic Design'],
    links: { live: 'https://getchongcbd.com' },
    cta: 'View Project'
  },
  {
    id: 'cheech-and-chong',
    title: 'Cheech and Chong',
    kind: 'Client website',
    image: '/media/projects/screenshot-12.png',
    tagline: 'Shopify theme customization, landing page design, product merchandising',
    highlights: [
      'Custom Shopify theme sections for THC Drinks, Edibles, THC Shots, Vapes, Tinctures collections',
      'Designed and built Cruise Crews landing page and Good Vibes/Nice Dreams product pages',
      'Custom HTML/CSS/Liquid integration for product filters, countdown timers, trust badges',
      'Under construction banner system with product gating logic'
    ],
    tags: ['Shopify', 'Liquid', 'HTML5', 'CSS3', 'JavaScript', 'Graphic Design', 'E-commerce'],
    links: { live: 'https://cheechandchong.com' },
    cta: 'View Project'
  }
];"""

# Insert before the last '];'
insert_pos = content.rfind("];")
if insert_pos == -1:
    print("ERROR: Could not find '];' in file")
    exit(1)

# Insert the new projects before '];'
new_content = content[:insert_pos] + new_projects + "\n];"
# Wait, that's wrong - we need to insert before the '];', not after
# Let me reconsider: the '];' is at the very end. We need to replace it.
# Actually, let me just replace the last occurrence

# Find the last '];' and the text before it
last_bracket = content.rfind("];")
# Find the preceding newline pattern
# The pattern is: cta: 'View Demo',\n  }\n];
pattern = "    cta: 'View Demo',\n  }\n];"
replacement = "    cta: 'View Demo',\n  },\n  {\n    id: 'tommy-chong-cbd',\n    title: 'Tommy Chong\'s CBD',\n    kind: 'Client website',\n    image: '/media/projects/screenshot-11.png',\n    tagline: 'Full-stack WordPress/WooCommerce development with Shopify sync',\n    highlights: [\n      'Created custom WooCommerce product templates',\n      'Updated WooCommerce product pricing and details across catalog',\n      'Implemented custom scripts for Shopify -> WooCommerce data sync',\n      'Custom HTML/CSS integration within Elementor page builder'\n    ],\n    tags: ['WordPress', 'WooCommerce', 'Shopify', 'PHP / MySQL', 'CSS', 'Elementor', 'JavaScript', 'Graphic Design'],\n    links: { live: 'https://getchongcbd.com' },\n    cta: 'View Project'\n  },\n  {\n    id: 'cheech-and-chong',\n    title: 'Cheech and Chong',\n    kind: 'Client website',\n    image: '/media/projects/screenshot-12.png',\n    tagline: 'Shopify theme customization, landing page design, product merchandising',\n    highlights: [\n      'Custom Shopify theme sections for THC Drinks, Edibles, THC Shots, Vapes, Tinctures collections',\n      'Designed and built Cruise Crews landing page and Good Vibes/Nice Dreams product pages',\n      'Custom HTML/CSS/Liquid integration for product filters, countdown timers, trust badges',\n      'Under construction banner system with product gating logic'\n    ],\n    tags: ['Shopify', 'Liquid', 'HTML5', 'CSS3', 'JavaScript', 'Graphic Design', 'E-commerce'],\n    links: { live: 'https://cheechandchong.com' },\n    cta: 'View Project'\n  }\n];"

if pattern in content:
    new_content = content.replace(pattern, replacement)
    with open(fpath, "w", encoding="utf-8") as f:
        f.write(new_content)
    print("SUCCESS: Projects added")
else:
    print("ERROR: Pattern not found in file")
    # Show what's at the end
    print("Last 100 chars:", repr(content[-100:]))