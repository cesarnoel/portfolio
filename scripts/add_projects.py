import sys

fpath = "d:/ClineDesktop/Cline/portfolio/portfolio/src/data/portfolio.js"
with open(fpath, "r", encoding="utf-8") as f:
    content = f.read()

old = """    cta: 'View Demo',
  }
];"""

new = """    cta: 'View Demo',
  },
  {
    id: 'tommy-chong-cbd',
    title: "Tommy Chong's CBD",
    kind: 'Client website',
    image: '/media/projects/screenshot-11.png',
    tagline: 'Full-stack WordPress/WooCommerce development with Shopify sync',
    highlights: [
      'Created custom WooCommerce product templates',
      'Updated WooCommerce product pricing and details across catalog',
      'Implemented custom scripts for Shopify \u2192 WooCommerce data sync',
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

if old in content:
    content = content.replace(old, new)
    with open(fpath, "w", encoding="utf-8") as f:
        f.write(content)
    print("Success: Projects added")
else:
    print("Error: Old text not found")
    sys.exit(1)