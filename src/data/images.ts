export interface ImageAsset {
  src: string;
  alt: string;
  caption?: string;
}

export const BRAND_IMAGES = {
  heroPortrait: {
    src: '/src/assets/images/hero_creator_portrait_1798729788119.jpg',
    alt: 'Creative director standing outdoors in morning daylight wearing a dark blazer over an ivory knit',
  },
  heroCameraStudio: {
    src: '/src/assets/images/hero_camera_studio_1798729792677.jpg',
    alt: 'Creator framing a shot with a compact mirrorless camera inside a warm sunlit studio',
  },
  heroDeskHardware: {
    src: '/src/assets/images/hero_desk_hardware_1798729789487.jpg',
    alt: 'Minimalist workspace with laptop, matte black headphones, and ceramic coffee cup in morning light',
  },
  brandsArchitecture: {
    src: '/src/assets/images/card_brands_architecture_1798729791189.jpg',
    alt: 'Sunlit limestone and concrete architecture against a clear pale blue sky',
  },
  creatorsPortrait: {
    src: '/src/assets/images/card_creators_portrait_1798729804300.jpg',
    alt: 'Creator looking upward into clear daylight against a pale blue sky',
  },
  studioCollaboration: {
    src: '/src/assets/images/studio_collaboration_scene_1798729793618.jpg',
    alt: 'Brand strategist and hardware creator reviewing notes alongside a camera rig and mechanical keyboard in a daylight studio',
  },
} as const satisfies Record<string, ImageAsset>;
