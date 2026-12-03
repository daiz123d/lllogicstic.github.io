import type { ProfileContent } from './profile-structure';

export const profileEn: ProfileContent = {
  navigation: 'In this profile',
  navigationLabels: { overview: 'Overview', 'regional-network': 'Network', 'full-truckload': 'Trucking', fleet: 'Fleet', monitoring: 'Monitoring', 'shipment-process': 'Process' },
  contactTitle: 'Let’s plan your next cross-border shipment',
  chapters: {
    overview: {
      title: 'Cross-border trucking across China, Vietnam and ASEAN',
      intro: 'KLD Vietnam Company Limited specializes in road freight for international supply chains. We provide cross-border and domestic FTL and LTL, supported by consolidation, customs brokerage and multimodal transport.',
      facts: [['Door to door and factory to factory', 'Road freight is the core of our transport offering.']],
    },
    advantages: {
      title: 'Why KLD Vietnam?',
      intro: 'Road freight for international forwarders and manufacturers.',
      facts: [
        ['Cross-border focus', 'China–Vietnam and onward ASEAN corridors.'],
        ['Flexible FTL and LTL', 'Dedicated vehicles and consolidation options.'],
        ['On-site customs', 'Direct field handling at key border gates.'],
        ['Special cargo', 'Air suspension and transport options for oversized cargo.'],
        ['Packing and handling', 'Cargo preparation for cross-border shipments.'],
        ['Shipment visibility', 'GPS positioning and vehicle video monitoring.'],
      ],
    },
    'regional-network': {
      title: 'Regional transport network',
      intro: 'Road connections from mainland China and Hong Kong via Vietnam to Laos, Thailand, Cambodia, Malaysia and Singapore.',
      facts: [
        ['Destinations and hubs', 'Chongqing, Shanghai, Hanoi, Vientiane, Bangkok, Ho Chi Minh City, Phnom Penh, Penang, Singapore and Hong Kong.'],
        ['Border gateway', 'Pingxiang / Huu Nghi. The source map also marks Macau with an asterisk.'],
        ['Reading the network', 'The profile map shows schematic routes, destinations, hubs, border gates and warehouses.'],
      ],
    },
    'border-network': {
      title: 'On-site customs clearance network',
      intro: 'Customs clearance and direct field handling at the border pairs listed in the company profile.',
      facts: [
        ['Mainland China / Hong Kong', 'Futian.'],
        ['Mainland China / Macau', 'Zhuhai.'],
        ['Vietnam / China', 'Mong Cai, Huu Nghi, Tan Thanh, Chi Ma, Coc Nam, Kim Thanh, Thanh Thuy, Tra Linh and Ta Lung.'],
        ['Vietnam / Laos', 'Cau Treo, Cha Lo and Lao Bao.'],
        ['Laos / Thailand', 'Savannakhet and Thakhek.'],
        ['Thailand / Malaysia', 'Sadao / Bukit Kayu Hitam.'],
        ['Malaysia / Singapore', 'Tuas / Tanjung Kupang.'],
        ['Vietnam / Cambodia', 'Moc Bai and Binh Hiep.'],
      ],
    },
    'full-truckload': {
      title: 'FTL — Full truckload',
      intro: 'Dedicated factory-to-factory transport for high-volume shipments, with fewer consolidation steps and direct planning.',
      steps: ['Factory pickup', 'Origin truck', 'Border clearance', 'Transfer or lift-on/lift-off if required', 'Destination truck', 'Final delivery'],
    },
    consolidation: {
      title: 'LTL — Cross-border consolidation',
      intro: 'Consolidation warehouses combine flexible cargo volumes before onward distribution.',
      facts: [
        ['East China · Suzhou warehouse', 'Collection from Kunshan, Suzhou, Wuxi and Shanghai.'],
        ['South China · Dongguan warehouse', 'Collection from Dongguan, Shenzhen, Huizhou and Fujian.'],
        ['West China · Chongqing warehouse', 'Collection from Chongqing and Chengdu.'],
        ['Hong Kong · Hong Kong warehouse', 'Local collection.'],
      ],
      steps: ['Consolidation warehouse', 'Futian IFTZ', 'Pingxiang', 'Vietnam', 'Regional distribution to Vietnam, Thailand, Malaysia and Singapore'],
    },
    'field-operations': {
      title: 'China–Vietnam field operations',
      intro: 'Operational support at major China–Vietnam border crossings.',
      facts: [
        ['Mong Cai / Dongxing', 'On-site customs clearance and field handling.'],
        ['Huu Nghi / Pingxiang and Tan Thanh', 'Additional China–Vietnam gateway support.'],
        ['Other direct-operation gates', 'Chi Ma, Coc Nam, Kim Thanh, Thanh Thuy, Tra Linh and Ta Lung.'],
      ],
    },
    fleet: {
      title: 'Fleet and equipment',
      intro: 'Road vehicles and equipment prepared for cross-border shipments.',
      facts: [['Cargo trucks', '30'], ['Container tractors', '38'], ['Flatbed trucks', '4'], ['Low-bed trailers', '2'], ['High-bar trucks', '2'], ['Forklifts', '4'], ['Border-ready containers', '30']],
      note: 'Figures are from the 19 September 2026 company profile. Prepared containers are available for loading at border gates. Confirm current availability with Sales.',
    },
    'project-cargo': {
      title: 'Project, oversized and overweight cargo',
      intro: 'Transport planning for industrial machinery, factory equipment and complex loads.',
      steps: ['Route survey', 'Transport planning', 'Permit and border coordination', 'Equipment selection', 'Loading', 'Cross-border transport', 'Delivery'],
    },
    warehousing: {
      title: 'Warehousing and distribution',
      intro: 'Consolidation, handling and cargo preparation along the transport chain.',
      facts: [
        ['Consolidation locations', 'Shanghai, Shenzhen and Chongqing in mainland China, plus Hong Kong, Bac Ninh, Ayutthaya and Penang.'],
        ['Cargo handling', 'Loading, unloading, forklift handling, LTL consolidation and staging.'],
        ['Storage, distribution and packing', 'Packing, securing and preparation according to cargo dimensions and handling needs.'],
      ],
      note: 'Warehouse space and packing materials are arranged to suit each shipment.',
    },
    multimodal: {
      title: 'Customs and multimodal coordination',
      intro: 'On-site field handling at selected gates is coordinated with customs documentation and the selected transport route.',
      facts: [['Transport options', 'Truck–air, truck–sea and truck–rail.']],
      steps: ['Factory or origin', 'On-site customs and field handling', 'Main transport mode', 'Destination clearance', 'Final delivery'],
      note: 'Field handling follows the selected mode and routing plan.',
    },
    monitoring: {
      title: 'Shipment visibility',
      intro: 'Vehicle positioning and video monitoring support shipment updates.',
      facts: [
        ['GPS positioning', 'Vehicle location and route monitoring.'],
        ['Vehicle video', 'Live video from vehicle cameras.'],
        ['Shipment updates', 'Status alerts and confirmations.'],
      ],
      note: 'The current monitoring platform and deployment scope are subject to confirmation.',
    },
    safety: {
      title: 'Safety and security',
      intro: 'Vehicle and warehouse monitoring support cargo controls.',
      facts: [['Vehicle cameras', 'Cab, road and cargo-area views.'], ['Container controls', 'Locks, seals and door-opening alerts.'], ['Warehouse CCTV', 'Around-the-clock monitoring.']],
      note: 'Monitoring coverage and equipment configuration are confirmed for each shipment.',
    },
    industries: {
      title: 'Who we serve',
      intro: 'Regular cross-border shipments and project-specific transport for industrial and logistics customers.',
      facts: [
        ['Manufacturers', 'Electronics and high-tech, automotive, industrial manufacturing, and machinery and production equipment.'],
        ['Logistics and commerce', 'Global freight forwarders, 3PL and 4PL providers, retail and consumer goods, and industrial project supply chains.'],
      ],
    },
    'shipment-process': {
      title: 'How we manage your shipment',
      intro: 'From route planning to delivery confirmation.',
      steps: ['Inquiry', 'Route and cost analysis', 'Truck planning', 'Pickup', 'Export customs', 'Border operations', 'Import customs', 'Cross-border transport', 'Final delivery', 'Proof of delivery and completion'],
      note: 'The operating sequence depends on the selected route and customs requirements.',
    },
    packing: {
      title: 'Professional packing and handling',
      intro: 'Cargo preparation supports safe transit for equipment, machinery and general cargo moving across borders.',
      steps: ['Cargo assessment', 'Packing plan and materials', 'Loading and securing', 'Border transport'],
      note: 'Packing, loading and securing are planned around cargo dimensions, handling needs and route.',
    },
  },
};
