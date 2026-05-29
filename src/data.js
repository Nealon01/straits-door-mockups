export const company = {
  name: 'Straits Door Company',
  shortName: 'Straits Door',
  tagline: 'Pittsburgh’s door company since 1958.',
  founded: 1958,
  phone: '412-784-9400',
  phoneHref: 'tel:+14127849400',
  email: 'info@straitsdoor.com',
  address: {
    street: '5145 Harrison Street',
    city: 'Pittsburgh',
    state: 'PA',
    zip: '15201',
    neighborhood: 'Lawrenceville',
  },
  hours: [
    { day: 'Mon–Fri', time: '7:30 AM – 4:30 PM' },
    { day: 'Saturday', time: '8:00 AM – 12:00 PM' },
    { day: 'Sunday', time: 'Closed' },
  ],
  serviceArea: 'Western Pennsylvania',
}

export const founders = [
  { name: 'Ray Bauer Sr.', role: 'Co-Founder', years: '1958–1987' },
  { name: 'Don Lascher', role: 'Co-Founder', years: '1958–1997' },
]

export const leadership = [
  { name: 'Ray Bauer Jr.', role: 'Owner' },
  { name: 'Mike Bauer', role: 'Owner' },
  { name: 'Mark Lascher', role: 'Owner' },
]

export const brands = {
  interior: ['JELD-WEN', 'Woodport', 'Shusters', 'Born', 'Wholesale Millwork', 'Short Tree Products', 'Metrie'],
  exterior: ['Taylor Door', 'Signature Doors Inc.', 'Shusters'],
  hardware: ['Schlage', 'Emtek'],
  commercial: ['PDQ Locks', 'Tell Manufacturing', 'Reese USA', 'Timely Frames'],
}

export const interiorStyles = [
  { name: 'Panel', desc: 'Classic 2, 4, and 6-panel configurations in solid wood and MDF.' },
  { name: 'Glass Panel', desc: 'French and divided-light styles. Lets light pass while keeping rooms defined.' },
  { name: 'Bi-Fold', desc: 'Space-saving doors for closets and pantries. Pre-finished or paint-grade.' },
  { name: 'Louver', desc: 'Ventilated panels. Common for laundry rooms, mechanical closets, and pantries.' },
  { name: 'Molded & Flush', desc: 'Smooth or pressed-pattern doors. Affordable, paint-ready, durable.' },
  { name: 'Custom Wood', desc: 'Built-to-spec doors in oak, maple, cherry, walnut, and more.' },
]

export const exteriorMaterials = [
  { name: 'Steel', headline: 'Strong. Affordable. Energy-efficient.', desc: 'Insulated steel doors offer the best security-to-price ratio. Available in dozens of paint colors and stamped designs.' },
  { name: 'Fiberglass', headline: 'Looks like wood. Lasts like steel.', desc: 'Won’t warp, rot, or rust. Realistic woodgrain textures and stain-grade finishes available.' },
  { name: 'Wood', headline: 'Hand-carved character.', desc: 'Mahogany, oak, knotty alder. Real wood for a real entrance. Custom carving and lite configurations on request.' },
]

export const hardwareCategories = [
  { name: 'Locksets', count: 42 },
  { name: 'Deadbolts', count: 18 },
  { name: 'Handle Sets', count: 27 },
  { name: 'Hinges', count: 31 },
  { name: 'Door Closers', count: 12 },
  { name: 'Trim & Auxiliary', count: 56 },
]

export const sampleHardware = [
  { id: 'sch-camelot-001', sku: 'F60-CAM-505-ACC', brand: 'Schlage', name: 'Camelot Handle Set with Accent Lever', finish: 'Aged Bronze', price: 189.99, category: 'Handle Sets', img: 'handleset-bronze' },
  { id: 'sch-plymouth-002', sku: 'F51A-PLY-619', brand: 'Schlage', name: 'Plymouth Knob Keyed Entry', finish: 'Satin Nickel', price: 64.99, category: 'Locksets', img: 'knob-nickel' },
  { id: 'emt-quincy-003', sku: 'EMT-QUI-US15', brand: 'Emtek', name: 'Quincy Knob with Disk Rosette', finish: 'Satin Nickel', price: 132.00, category: 'Locksets', img: 'knob-emtek' },
  { id: 'sch-b60n-004', sku: 'B60N-505', brand: 'Schlage', name: 'B60N Single Cylinder Deadbolt', finish: 'Aged Bronze', price: 78.50, category: 'Deadbolts', img: 'deadbolt-bronze' },
  { id: 'emt-tuscany-005', sku: 'EMT-TUSC-US10B', brand: 'Emtek', name: 'Tuscany Handle Set, Tuscany Lever', finish: 'Oil-Rubbed Bronze', price: 412.00, category: 'Handle Sets', img: 'handleset-oilrubbed' },
  { id: 'sch-encode-006', sku: 'BE489WB-CAM-622', brand: 'Schlage', name: 'Encode Smart WiFi Deadbolt', finish: 'Matte Black', price: 299.99, category: 'Deadbolts', img: 'smartlock-black' },
  { id: 'emt-rect-007', sku: 'EMT-RECT-US26', brand: 'Emtek', name: 'Rectangular Stretto Bar Pull', finish: 'Polished Chrome', price: 56.00, category: 'Trim & Auxiliary', img: 'pull-chrome' },
  { id: 'sch-hinge-008', sku: 'HG-4040-15', brand: 'Schlage', name: 'Heavy-Duty Hinge, Pair', finish: 'Satin Nickel', price: 14.99, category: 'Hinges', img: 'hinge-nickel' },
]

export const testimonials = [
  { quote: 'Third generation in this house, third generation buying doors from Straits. They’ve never not had what we needed.', name: 'Karen M.', location: 'Squirrel Hill' },
  { quote: 'I called three places. Straits was the only one who picked up. Door was installed two weeks later.', name: 'Dave R.', location: 'Mt. Lebanon' },
  { quote: 'Their commercial team helped us spec out 40 doors for a school retrofit. On time, on budget.', name: 'Jennifer P.', location: 'Pittsburgh Public Schools Contractor' },
]

export const milestones = [
  { year: 1958, text: 'Ray Bauer Sr. and Don Lascher open a small storefront on Brookline Boulevard.' },
  { year: 1972, text: 'Expansion to a manufacturing facility on Suismon Street, Northside.' },
  { year: 1984, text: 'A fire destroys the Suismon location. The team rebuilds within the year.' },
  { year: 1985, text: 'New home opens on Harrison Street in Lawrenceville — where we still are today.' },
  { year: 1987, text: 'Ray Bauer Sr. retires. Ray Jr. and Mike Bauer take the helm.' },
  { year: 1997, text: 'Don Lascher retires. Mark Lascher joins as third partner.' },
  { year: 2023, text: '65 years in business. Tens of thousands of doors hung across Western PA.' },
]
