import heroBespokeKitchenImg from '../assets/images/hero_bespoke_kitchen_1796417889458.jpg';
import bespokeFurnitureTableImg from '../assets/images/bespoke_furniture_table_1796417890058.jpg';
import customFittedWardrobeImg from '../assets/images/custom_fitted_wardrobe_1796417890161.jpg';
import luxuryKitchenLarderImg from '../assets/images/luxury_kitchen_larder_1796417890957.jpg';
import householdJoineryShelvingImg from '../assets/images/household_joinery_shelving_1796417890699.jpg';
import bespokeBootroomJoineryImg from '../assets/images/bespoke_bootroom_joinery_1796417891187.jpg';

export const JOINERY_IMAGES = {
  heroKitchen: heroBespokeKitchenImg,
  furnitureTable: bespokeFurnitureTableImg,
  fittedWardrobe: customFittedWardrobeImg,
  kitchenLarder: luxuryKitchenLarderImg,
  alcoveShelving: householdJoineryShelvingImg,
  bootroomJoinery: bespokeBootroomJoineryImg,
} as const;

export type ProjectTypeOption =
  | 'Bespoke Furniture'
  | 'Custom-Built Joinery'
  | 'Kitchen Fitting'
  | 'Household Joinery'
  | 'Other Enquiry';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  craftDetail: string;
  image: string;
  alt: string;
  projectType: ProjectTypeOption;
}

export type GalleryFilter = 'All Projects' | 'Kitchens' | 'Joinery' | 'Furniture';

export interface GalleryWorkItem {
  id: string;
  title: string;
  categoryLabel: string;
  filterGroup: Exclude<GalleryFilter, 'All Projects'>;
  finishDetail: string;
  description: string;
  image: string;
  alt: string;
  projectType: ProjectTypeOption;
  gridSpanClass: string;
}

export const CONTACT_DETAILS = {
  businessName: 'Wyatt Bespoke Joinery',
  tagline: 'Because you deserve it.',
  phoneDisplay: '07825 271978',
  phoneHref: 'tel:+447825271978',
  whatsappHref: 'https://wa.me/447825271978',
  location: 'Worcestershire, United Kingdom',
} as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'bespoke-furniture',
    number: '01',
    title: 'Bespoke Furniture',
    description:
      'Custom-built furniture designed around your space, preferences and requirements.',
    craftDetail: 'Solid European oak, walnut & tailored finishes',
    image: bespokeFurnitureTableImg,
    alt: 'Handcrafted bespoke solid European oak dining table and fluted timber sideboard in a Worcestershire dining room',
    projectType: 'Bespoke Furniture',
  },
  {
    id: 'custom-built-joinery',
    number: '02',
    title: 'Custom-Built Joinery',
    description:
      'Tailor-made joinery projects designed to complement your home and interior.',
    craftDetail: 'Floor-to-ceiling fitted wardrobes & architectural millwork',
    image: customFittedWardrobeImg,
    alt: 'Custom-built floor-to-ceiling fitted wardrobes and dressing room cabinetry in smoked oak and matte ivory',
    projectType: 'Custom-Built Joinery',
  },
  {
    id: 'kitchen-fitting',
    number: '03',
    title: 'Kitchen Fitting',
    description:
      'Professional kitchen fitting to help create beautiful, functional kitchen spaces.',
    craftDetail: 'Precision cabinet installation, worktops & larder joinery',
    image: luxuryKitchenLarderImg,
    alt: 'Custom-built bespoke oak kitchen pantry larder cupboard with dovetail drawers and limestone worktop',
    projectType: 'Kitchen Fitting',
  },
  {
    id: 'household-joinery',
    number: '04',
    title: 'Household Joinery',
    description:
      'A range of household joinery projects, carefully crafted to suit your home.',
    craftDetail: 'Alcove shelving, window seats, panelling & storage',
    image: householdJoineryShelvingImg,
    alt: 'Bespoke walnut alcove bookcase shelving and custom upholstered window seat in a Worcestershire residence',
    projectType: 'Household Joinery',
  },
];

export const GALLERY_WORKS: GalleryWorkItem[] = [
  {
    id: 'shaker-fitted-kitchen',
    title: 'Country House Shaker Kitchen',
    categoryLabel: 'Luxury Fitted Kitchens',
    filterGroup: 'Kitchens',
    finishDetail: 'Natural oak & hand-painted ivory cabinetry',
    description:
      'A sunlit Worcestershire kitchen featuring full-height timber larder cupboards, shaker cabinetry, and a honed marble island fitted with aged brass hardware.',
    image: heroBespokeKitchenImg,
    alt: 'Luxurious bespoke fitted kitchen with handcrafted warm oak and soft ivory shaker cabinetry and marble island',
    projectType: 'Kitchen Fitting',
    gridSpanClass: 'md:col-span-8 h-[320px] sm:h-[380px] lg:h-[460px]',
  },
  {
    id: 'smoked-oak-wardrobes',
    title: 'Tailored Dressing Room & Wardrobes',
    categoryLabel: 'Bespoke Fitted Wardrobes',
    filterGroup: 'Joinery',
    finishDetail: 'Smoked oak veneer & recessed lighting',
    description:
      'Floor-to-ceiling fitted bedroom wardrobes sculpted cleanly around period cornicing, integrating soft-close oak drawers, open shelving, and a bespoke vanity recess.',
    image: customFittedWardrobeImg,
    alt: 'Floor-to-ceiling bespoke fitted bedroom wardrobes and dressing room cabinetry in warm smoked oak and ivory',
    projectType: 'Custom-Built Joinery',
    gridSpanClass: 'md:col-span-4 h-[340px] sm:h-[380px] lg:h-[460px]',
  },
  {
    id: 'boot-room-hallway',
    title: 'Hallway & Boot Room Millwork',
    categoryLabel: 'Interior Joinery',
    filterGroup: 'Joinery',
    finishDetail: 'Solid English oak bench & wall panelling',
    description:
      'Practical country living refined through solid oak bench seating, recessed footwear cubbies, tall panelled coat cupboards, and continuous hallway dado panelling.',
    image: bespokeBootroomJoineryImg,
    alt: 'Custom-built oak boot room bench seating and tall panelled coat cupboards in a bright hallway',
    projectType: 'Household Joinery',
    gridSpanClass: 'md:col-span-4 h-[340px] sm:h-[380px] lg:h-[420px]',
  },
  {
    id: 'walnut-alcove-library',
    title: 'Walnut Alcove Library & Window Seat',
    categoryLabel: 'Bespoke Shelving',
    filterGroup: 'Joinery',
    finishDetail: 'Warm American walnut & brass cup pulls',
    description:
      'Built-in alcove bookcases and lower storage cupboards paired with a bespoke window seat with deep drawers beneath, finished to complement exposed ceiling beams.',
    image: householdJoineryShelvingImg,
    alt: 'Bespoke built-in walnut alcove shelving and custom window seat cabinetry overlooking a stone garden',
    projectType: 'Household Joinery',
    gridSpanClass: 'md:col-span-8 h-[320px] sm:h-[380px] lg:h-[420px]',
  },
  {
    id: 'oak-dining-sideboard',
    title: 'European Oak Table & Fluted Sideboard',
    categoryLabel: 'Wooden Furniture',
    filterGroup: 'Furniture',
    finishDetail: 'Hand-rubbed oak & honed slate top',
    description:
      'Freestanding dining furniture crafted to order: a solid European oak dining table alongside a fluted-door sideboard with exposed dovetail drawer fronts.',
    image: bespokeFurnitureTableImg,
    alt: 'Handcrafted solid oak dining table and fluted timber sideboard credenza in a warm ivory dining room',
    projectType: 'Bespoke Furniture',
    gridSpanClass: 'md:col-span-6 h-[320px] sm:h-[360px] lg:h-[380px]',
  },
  {
    id: 'oak-pantry-larder',
    title: 'Dovetail Oak Pantry Larder',
    categoryLabel: 'Custom-Built Cabinets',
    filterGroup: 'Kitchens',
    finishDetail: 'Quarter-sawn oak & limestone shelf',
    description:
      'A classic freestanding-style larder cupboard built to exact kitchen dimensions, complete with deep dovetail oak drawers, spice racks, and concealed lighting.',
    image: luxuryKitchenLarderImg,
    alt: 'Custom-built oak pantry larder cupboard with solid timber dovetail drawers and stone preparation shelf',
    projectType: 'Kitchen Fitting',
    gridSpanClass: 'md:col-span-6 h-[320px] sm:h-[360px] lg:h-[380px]',
  },
];
