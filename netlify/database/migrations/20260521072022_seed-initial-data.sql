-- Seed initial job listings
INSERT INTO jobs (title, department, type, location, description, skills, is_active, display_order) VALUES
(
  'Logistics Coordinator',
  'Logistics & Freight',
  'Full-Time',
  'Dubai, UAE',
  'Coordinate freight movements, manage shipment documentation, and liaise with carriers and customs authorities.',
  ARRAY['Freight Management', 'Documentation', 'MS Office', 'Communication'],
  true, 1
),
(
  'Retail Store Manager',
  'Retail & Hypermarkets',
  'Full-Time',
  'Ajman, UAE',
  'Lead store operations, manage staff, ensure product availability, and deliver excellent customer experiences.',
  ARRAY['Retail Operations', 'Team Leadership', 'Inventory Management', 'Customer Service'],
  true, 2
),
(
  'Digital Marketing Specialist',
  'Marketing',
  'Full-Time',
  'Dubai, UAE',
  'Drive digital presence across social platforms, manage campaigns, and grow brand awareness for Leptis brands.',
  ARRAY['Social Media', 'SEO/SEM', 'Content Creation', 'Analytics'],
  true, 3
),
(
  'Warehouse Operations Supervisor',
  'Logistics & Freight',
  'Full-Time',
  'Jebel Ali, Dubai',
  'Oversee daily warehouse operations, manage teams, ensure safe storage practices, and optimize inventory flow.',
  ARRAY['Warehouse Management', 'Team Supervision', 'Safety Compliance', 'WMS Software'],
  true, 4
),
(
  'Fresh Produce Category Manager',
  'Fresh Markets',
  'Full-Time',
  'RAK, UAE',
  'Source and manage fresh produce categories, build supplier relationships, and ensure product quality standards.',
  ARRAY['Category Management', 'Supplier Relations', 'Quality Control', 'Negotiation'],
  true, 5
),
(
  'Restaurant Shift Supervisor',
  'Food & Hospitality',
  'Full-Time',
  'Dubai, UAE',
  'Supervise restaurant service operations, train staff, maintain quality standards, and ensure guest satisfaction.',
  ARRAY['Hospitality', 'Team Training', 'Service Standards', 'Problem Solving'],
  true, 6
);

-- Seed initial service offerings
INSERT INTO offers (title, subtitle, description, icon, color, features, is_active, display_order) VALUES
(
  'Logistics & Freight',
  'Global Supply Chain Solutions',
  'End-to-end logistics services including sea freight, air freight, land transportation, customs clearance, and supply chain management.',
  '🚢',
  '#194a9a',
  ARRAY['Sea & Air Freight', 'Customs Clearance', 'Warehousing & Distribution', 'Last-Mile Delivery', 'Supply Chain Consulting'],
  true, 1
),
(
  'Trading & Exports',
  'Regional & International Trade',
  'We facilitate the export and import of a wide range of commodities including foodstuff, consumer goods, building materials, and industrial products.',
  '📦',
  '#e30613',
  ARRAY['Commodity Trading', 'Import & Export', 'Trade Finance', 'Market Entry Strategy', 'Supplier Sourcing'],
  true, 2
),
(
  'Retail & Hypermarkets',
  'Premium Shopping Experiences',
  'Leptis operates hypermarkets and retail centers that offer premium products across food, electronics, apparel, and household categories.',
  '🛒',
  '#1a9a52',
  ARRAY['Hypermarket Operations', 'Retail Store Management', 'Category Management', 'Loyalty Programs', 'E-commerce Integration'],
  true, 3
),
(
  'Fresh Markets',
  'Quality Fresh Produce',
  'Leptis Fresh brings quality fruits, vegetables, organic produce, and specialty foods to consumers who value freshness and nutrition.',
  '🥦',
  '#d4a843',
  ARRAY['Fresh Produce', 'Organic Products', 'Cold Chain Logistics', 'Farm-to-Shelf', 'Health & Wellness'],
  true, 4
),
(
  'Food & Hospitality',
  'Culinary & Dining Concepts',
  'From restaurants to catering services, Leptis delivers memorable dining experiences rooted in authentic flavors and warm hospitality.',
  '🍽️',
  '#7c3aed',
  ARRAY['Restaurant Operations', 'Catering Services', 'Menu Development', 'Event Dining', 'Food Consulting'],
  true, 5
),
(
  'Projects & Development',
  'Commercial Infrastructure',
  'Leptis undertakes commercial development projects including shopping complexes, logistics facilities, and mixed-use developments.',
  '🏗️',
  '#0891b2',
  ARRAY['Commercial Development', 'Project Management', 'Facility Management', 'Fit-out & Renovation', 'Real Estate Consulting'],
  true, 6
);
