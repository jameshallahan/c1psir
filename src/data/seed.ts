/**
 * Seed Data for Peninsula Sotheby's Digital Gateway
 *
 * This data follows the PRD content guidelines:
 * - Editorial property narratives, not spec sheets
 * - No aggressive sales language
 * - Quality over quantity
 */

import { Property, Agent, Content, Whisper } from '../types';

// Agents
export const agents: Agent[] = [
  {
    id: 'agent-001',
    name: 'James McKay',
    title: 'Head Coach & Principal',
    photo_url: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400',
    mobile: '+61 400 000 001',
    email: 'james@peninsulasothebys.com.au',
    bio: 'Peninsula native with two decades of experience connecting families with coastal homes.',
  },
  {
    id: 'agent-002',
    name: 'Sarah Chen',
    title: 'Senior Agent',
    photo_url: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
    mobile: '+61 400 000 002',
    email: 'sarah@peninsulasothebys.com.au',
    bio: 'Specializing in architectural homes and design-led properties across the southern Peninsula.',
  },
  {
    id: 'agent-003',
    name: 'Tom Richards',
    title: 'Agent',
    photo_url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400',
    mobile: '+61 400 000 003',
    email: 'tom@peninsulasothebys.com.au',
    bio: 'Third-generation Sorrento local with deep connections to the Peninsula community.',
  },
];

// Properties
export const properties: Property[] = [
  {
    id: 'prop-001',
    created_at: '2024-01-15T10:00:00Z',
    status: 'live',
    title: 'Sorrento Back Beach Sanctuary',
    slug: 'sorrento-back-beach-sanctuary',
    location: 'Sorrento',
    address: '42 Ocean Drive, Sorrento',
    architectural_style: 'Contemporary Coastal',
    narrative: `Positioned on the coveted back beach precinct of Sorrento, this home was designed by Kerry Phelan to embrace the ever-changing moods of Bass Strait. The architecture responds to site and season with equal grace.

Floor-to-ceiling glass frames the horizon while board-formed concrete anchors the structure to its coastal context. Inside, the palette is restrained—American oak, hand-troweled plaster, and natural stone create a sense of calm that mirrors the ocean beyond.

The living spaces flow seamlessly to a north-facing courtyard, protected from southern winds yet open to summer light. It's a home designed for the rituals of coastal life: morning swims, afternoon naps, long dinners with friends.`,
    details: {
      bedrooms: 4,
      land_size: '850sqm',
      year_built: 2021,
      architect: 'Kerry Phelan Design Office',
      features: ['Pool', 'Beach access', 'Guest suite', 'Wine cellar'],
    },
    location_context: {
      beach_distance: '90m walk',
      village_distance: '8 min drive',
      melbourne_distance: '90 min',
    },
    price_display: 'Contact agent',
    images: [
      { url: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200', alt_text: 'Ocean view from living room', order: 1 },
      { url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200', alt_text: 'Exterior facade', order: 2 },
      { url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200', alt_text: 'Kitchen and dining', order: 3 },
      { url: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200', alt_text: 'Pool area', order: 4 },
    ],
    featured: true,
    published_at: '2024-01-15T10:00:00Z',
    agent_id: 'agent-001',
    agent: agents[0],
  },
  {
    id: 'prop-002',
    created_at: '2024-01-10T10:00:00Z',
    status: 'quietly_available',
    title: 'Portsea Clifftop Residence',
    slug: 'portsea-clifftop-residence',
    location: 'Portsea',
    architectural_style: 'Mid-Century Modern Revival',
    narrative: `On one of Portsea's most elevated positions, this residence commands views that sweep from Point Nepean to Arthurs Seat. Originally built in 1968, the home has been thoughtfully reimagined for contemporary living while preserving the optimism of its mid-century origins.

The restoration retained the home's dramatic roofline and open-plan layout while introducing modern environmental systems and finishes. A new wing houses the primary suite with floor-to-ceiling glass that makes the view the first thing you see each morning.

Gardens by Paul Bangay step down the hillside in a series of terraced outdoor rooms, each with its own character—from native coastal plantings to formal hedged parterre. It's a property of rare provenance and presence.`,
    details: {
      bedrooms: 5,
      land_size: '2,400sqm',
      year_built: 1968,
      architect: 'Original: Robin Boyd. Restoration: SJB Architects',
      features: ['Tennis court', 'Guest house', 'Bangay gardens', 'Four-car garage'],
    },
    location_context: {
      beach_distance: '5 min walk to Portsea Back Beach',
      village_distance: '3 min drive',
      melbourne_distance: '100 min',
    },
    price_display: 'Expressions of interest',
    images: [
      { url: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200', alt_text: 'Clifftop view', order: 1 },
      { url: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1200', alt_text: 'Living room', order: 2 },
      { url: 'https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=1200', alt_text: 'Garden terrace', order: 3 },
    ],
    featured: true,
    published_at: '2024-01-10T10:00:00Z',
    agent_id: 'agent-001',
    agent: agents[0],
  },
  {
    id: 'prop-003',
    created_at: '2024-01-08T10:00:00Z',
    status: 'live',
    title: 'Flinders Village Cottage',
    slug: 'flinders-village-cottage',
    location: 'Flinders',
    address: '15 Cook Street, Flinders',
    architectural_style: 'Heritage Coastal',
    narrative: `In the heart of Flinders village, three doors from the general store, this c.1890 fisherman's cottage has been gently restored to honor its heritage while accommodating the way we live now.

Original weatherboards wrap a new core of polished concrete and steel, with a glass link connecting the heritage cottage to a contemporary rear pavilion. The kitchen opens to a walled garden with established citrus and a century-old wisteria that frames the outdoor dining area.

Walking distance to Flinders pier, the golf club, and some of the Peninsula's finest restaurants, this is village living at its most authentic. It's the kind of property that rarely comes to market.`,
    details: {
      bedrooms: 3,
      land_size: '480sqm',
      year_built: 1890,
      architect: 'Renovation: Planned Living Architects',
      features: ['Heritage listing', 'Walled garden', 'Walking distance to village'],
    },
    location_context: {
      beach_distance: '5 min walk to Flinders pier',
      village_distance: 'Within village',
      melbourne_distance: '85 min',
    },
    price_display: '$2,800,000 - $3,080,000',
    images: [
      { url: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200', alt_text: 'Cottage exterior', order: 1 },
      { url: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200', alt_text: 'Modern interior', order: 2 },
      { url: 'https://images.unsplash.com/photo-1600573472592-401b489a3cdc?w=1200', alt_text: 'Walled garden', order: 3 },
    ],
    featured: false,
    published_at: '2024-01-08T10:00:00Z',
    agent_id: 'agent-002',
    agent: agents[1],
  },
  {
    id: 'prop-004',
    created_at: '2024-01-05T10:00:00Z',
    status: 'sold',
    title: 'Blairgowrie Dune House',
    slug: 'blairgowrie-dune-house',
    location: 'Blairgowrie',
    architectural_style: 'Coastal Modernist',
    narrative: `Tucked into the dunes of Blairgowrie's ocean beach precinct, this Jackson Clements Burrows–designed home is a study in restraint and site response. The architecture emerges from the landscape, its weathered timber cladding echoing the tea-tree and she-oak surrounds.

Inside, a double-height living space faces the ocean through floor-to-ceiling glass. Materials are honest and warm—recycled messmate, honed bluestone, brass hardware aged naturally. The home moves with the light, from bright morning sun in the bedrooms to golden afternoon glow in the living areas.

A path through coastal banksia leads directly to the beach. It's the kind of home architects design for themselves.`,
    details: {
      bedrooms: 4,
      land_size: '980sqm',
      year_built: 2019,
      architect: 'Jackson Clements Burrows',
      features: ['Direct beach access', 'Outdoor shower', 'Double garage'],
    },
    location_context: {
      beach_distance: 'Direct access',
      village_distance: '4 min drive',
      melbourne_distance: '95 min',
    },
    price_display: 'Sold',
    images: [
      { url: 'https://images.unsplash.com/photo-1600607687644-aac4c3eac7f4?w=1200', alt_text: 'Dune setting', order: 1 },
      { url: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200', alt_text: 'Double height living', order: 2 },
    ],
    featured: false,
    published_at: '2024-01-05T10:00:00Z',
    agent_id: 'agent-001',
    agent: agents[0],
  },
  {
    id: 'prop-005',
    created_at: '2024-01-20T10:00:00Z',
    status: 'coming_soon',
    title: 'Rye Foreshore Opportunity',
    slug: 'rye-foreshore-opportunity',
    location: 'Rye',
    architectural_style: 'Development Site',
    narrative: `A rare opportunity to create your own vision on Rye's prized foreshore strip. This substantial site offers direct beach access and uninterrupted bay views—the canvas is yours to imagine.

Current improvements include a 1960s beach house that has served generations of the same family. The potential here is significant: subject to council approval, the site could accommodate a landmark residence or potentially a boutique development.

We're accepting expressions of interest from qualified buyers ahead of any public campaign.`,
    details: {
      land_size: '1,200sqm',
      features: ['Direct foreshore', 'Bay views', 'Development potential'],
    },
    location_context: {
      beach_distance: 'Direct frontage',
      village_distance: '2 min walk',
      melbourne_distance: '85 min',
    },
    price_display: 'Contact for details',
    images: [
      { url: 'https://images.unsplash.com/photo-1605146769289-440113cc3d00?w=1200', alt_text: 'Bay view from site', order: 1 },
    ],
    featured: false,
    published_at: '2024-01-20T10:00:00Z',
    agent_id: 'agent-003',
    agent: agents[2],
  },
  {
    id: 'prop-006',
    created_at: '2024-01-18T10:00:00Z',
    status: 'off_market',
    title: 'Sorrento Hilltop Estate',
    slug: 'sorrento-hilltop-estate',
    location: 'Sorrento',
    architectural_style: 'Estate Living',
    narrative: `On five elevated acres overlooking the bay, this estate represents a generational opportunity to acquire one of Sorrento's landmark properties. The main residence, tennis court, guest accommodation, and established gardens have been meticulously maintained by the current owners for over two decades.

This property is being offered exclusively through our network to qualified buyers. Please enquire for full details.`,
    details: {
      bedrooms: 6,
      land_size: '5 acres',
      features: ['Tennis court', 'Guest house', 'Established gardens', 'Bay views'],
    },
    location_context: {
      beach_distance: '10 min drive to multiple beaches',
      village_distance: '5 min drive',
      melbourne_distance: '90 min',
    },
    price_display: 'By private negotiation',
    images: [
      { url: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200', alt_text: 'Estate grounds', order: 1 },
      { url: 'https://images.unsplash.com/photo-1600047509358-9dc75507daeb?w=1200', alt_text: 'Main residence', order: 2 },
    ],
    featured: true,
    published_at: '2024-01-18T10:00:00Z',
    agent_id: 'agent-001',
    agent: agents[0],
  },
];

// Content - Journal
export const journalContent: Content[] = [
  {
    id: 'journal-001',
    type: 'journal',
    title: 'Why February is Peninsula Magic',
    slug: 'february-peninsula-magic',
    content: `February on the Peninsula has a particular quality. The crowds have thinned, the light is softer, and the beaches feel like they're yours again. It's when locals reclaim the coastline.

We've noticed a pattern over the years. The serious buyers—the ones who end up making offers—often make their first visit in February. They're not competing with holiday crowds for restaurant tables. They can actually park near the beach. They experience the Peninsula as residents do, not as visitors.

The market reflects this rhythm too. After the January quiet, February brings renewed activity from buyers who've spent the summer thinking. They've done their research. They know what they want. They're ready to act.

For those considering a coastal move, this is the month to visit. Stay a few days if you can. Walk the beach at sunrise. Have dinner at the Baths. Feel what life here actually feels like when it's not peak season.

If you'd like to explore properties during your visit, we're happy to arrange private viewings around your schedule.`,
    featured_image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200',
    author_id: 'agent-001',
    author: agents[0],
    published_at: '2024-02-01T08:00:00Z',
  },
  {
    id: 'journal-002',
    type: 'journal',
    title: 'Three Conversations This Week',
    slug: 'three-conversations-this-week',
    content: `Every week brings conversations that reveal what people are really thinking about the market. Here are three from this week that stayed with me.

The first was with a couple who've owned in Portsea for fifteen years. They're not selling—they love their home—but they wanted to understand what's happening to values in their street. We talked about the difference between list prices and actual sales, and why the gap sometimes says more about seller expectations than buyer demand.

The second was with a young family relocating from Sydney. They'd assumed Peninsula prices would be lower than the Eastern Suburbs. They were surprised. Quality coastal property commands a premium regardless of which city you're near. What did appeal was the lifestyle value—what you get for your investment in terms of space, community, and access to nature.

The third was with an architect who's designing a home for a site his clients purchased through us last year. We walked the block together, talked about orientation and view lines, about how the home might age with the landscape rather than against it. These are the conversations that remind me why we do this work.`,
    featured_image: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1200',
    author_id: 'agent-001',
    author: agents[0],
    published_at: '2024-01-25T08:00:00Z',
  },
];

// Content - Places
export const placesContent: Content[] = [
  {
    id: 'place-001',
    type: 'place',
    title: 'The Baths Restaurant',
    slug: 'the-baths-restaurant',
    content: `Some restaurants succeed because of their food. Others because of their location. The Baths manages both, perched on the edge of Sorrento's front beach with views that make even bad days better.

The menu leans Mediterranean but knows where it is—local seafood treated simply, vegetables from Peninsula growers, wines from nearby vineyards. The service is confident without pretense.

Book for sunset if you can. Arrive early enough to walk the beach first. It's the kind of place that makes visitors understand why locals never leave.`,
    featured_image: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=1200',
    author_id: 'agent-002',
    author: agents[1],
    published_at: '2024-01-20T08:00:00Z',
    metadata: {
      category: 'dinner',
      address: '3278 Point Nepean Road, Sorrento',
      hours: 'Lunch & dinner daily',
      booking_url: 'https://thebaths.com.au',
    } as const,
  },
  {
    id: 'place-002',
    type: 'place',
    title: 'Pt Leo Estate',
    slug: 'pt-leo-estate',
    content: `Part winery, part sculpture park, part destination restaurant—Pt Leo defies easy categorization. The 50-hectare property along the Western Port coast has become one of the Peninsula's most significant cultural destinations.

The Laura restaurant requires booking weeks ahead, but the cellar door and sculpture walk are worth the visit alone. Works by Ai Weiwei, Anish Kapoor, and a rotating cast of international artists dot the landscape.

It's a perfect Peninsula day: wine, art, ocean views, and the sense of being somewhere genuinely special.`,
    featured_image: 'https://images.unsplash.com/photo-1560493676-04071c5f467b?w=1200',
    author_id: 'agent-002',
    author: agents[1],
    published_at: '2024-01-15T08:00:00Z',
    metadata: {
      category: 'wine',
      address: '3649 Frankston-Flinders Road, Merricks',
      hours: 'Daily 11am-5pm',
      booking_url: 'https://ptleoestate.com.au',
    } as const,
  },
  {
    id: 'place-003',
    type: 'place',
    title: 'Two Bays Walking Track',
    slug: 'two-bays-walking-track',
    content: `The Two Bays walk connects Dromana on the bay side to Cape Schanck on the ocean. Few people do the full 26 kilometers, but the best sections are the most accessible.

Start at Bushrangers Bay car park for the clifftop walk to Cape Schanck lighthouse. The path traces the coast through moonah woodland and coastal heath, with views that shift from intimate to epic as you round each headland.

Allow two hours for this section, longer if you want to descend to Bushrangers Bay itself. Pack water and a windproof layer—the weather here changes quickly.`,
    featured_image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200',
    author_id: 'agent-003',
    author: agents[2],
    published_at: '2024-01-10T08:00:00Z',
    metadata: {
      category: 'walk',
      address: 'Bushrangers Bay Road, Cape Schanck',
      hours: 'Dawn to dusk',
    } as const,
  },
];

// Content - People
export const peopleContent: Content[] = [
  {
    id: 'people-001',
    type: 'people',
    title: 'James McKay',
    slug: 'james-mckay',
    content: `James founded Peninsula Sotheby's with a simple belief: that real estate could be practiced with the same care and craft as any other professional service. Twenty years on, that philosophy shapes everything we do.

Before real estate, James studied architecture and worked briefly in design. That background shows in how he sees properties—not just as investments but as places where life unfolds.

When not working, you'll find him on the water. He's sailed competitively since childhood and still races most Saturdays through summer.`,
    featured_image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400',
    author_id: 'agent-001',
    author: agents[0],
    published_at: '2024-01-01T08:00:00Z',
    metadata: {
      title: 'Head Coach & Principal',
      quick_questions: [
        { question: 'Best Peninsula beach?', answer: 'Sullivan Bay at sunrise. You'll often have it to yourself.' },
        { question: 'Last book you read?', answer: 'Unreasonable Hospitality by Will Guidara. Changed how I think about service.' },
        { question: 'Coffee order?', answer: 'Long black, no sugar. From Common Ground in Sorrento if I have the choice.' },
      ],
      agent_id: 'agent-001',
    } as const,
  },
];

// Whispers (Market Intelligence)
export const whispers: Whisper[] = [
  {
    id: 'whisper-001',
    content: 'We're aware of three significant properties in Portsea likely to list before autumn.',
    published_at: '2024-01-28T10:00:00Z',
  },
  {
    id: 'whisper-002',
    content: 'Buyer enquiry for beachfront properties up 40% compared to this time last year.',
    published_at: '2024-01-25T10:00:00Z',
  },
  {
    id: 'whisper-003',
    content: 'A notable Sorrento hillside property may be coming to market after 30 years in the same family.',
    published_at: '2024-01-22T10:00:00Z',
  },
];

// Peninsula locations for preferences
export const peninsulaLocations = [
  'Sorrento',
  'Portsea',
  'Blairgowrie',
  'Rye',
  'Flinders',
  'Red Hill',
  'Main Ridge',
  'Merricks',
  'Balnarring',
  'Somers',
  'Dromana',
  'Safety Beach',
  'Mount Martha',
  'Mornington',
];

// Budget ranges
export const budgetRanges = [
  'Under $2M',
  '$2M - $3M',
  '$3M - $5M',
  '$5M - $7M',
  '$7M - $10M',
  '$10M+',
];

// Property types
export const propertyTypes = [
  'House',
  'Apartment',
  'Land',
  'Rural',
  'Commercial',
];

// Buyer intents
export const buyerIntents = [
  'Buying now',
  '3-6 months',
  '6-12 months',
  'Just exploring',
];

export default {
  agents,
  properties,
  journalContent,
  placesContent,
  peopleContent,
  whispers,
  peninsulaLocations,
  budgetRanges,
  propertyTypes,
  buyerIntents,
};
