import type { Schema, Struct } from '@strapi/strapi';

export interface BlocksLandingPage extends Struct.ComponentSchema {
  collectionName: 'components_blocks_landing_pages';
  info: {
    displayName: 'LandingPage';
  };
  attributes: {
    blog: Schema.Attribute.Component<'elements.link', false>;
    contact: Schema.Attribute.Component<'elements.link', false>;
    dev: Schema.Attribute.Component<'elements.link', false>;
    heading: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images'>;
    logo: Schema.Attribute.Component<'elements.logo', false>;
    mainText: Schema.Attribute.Text;
    work: Schema.Attribute.Component<'elements.link', false>;
  };
}

export interface ElementsLink extends Struct.ComponentSchema {
  collectionName: 'components_elements_links';
  info: {
    displayName: 'ClickableIcon';
  };
  attributes: {
    href: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images'>;
    isExternal: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    text: Schema.Attribute.String;
  };
}

export interface ElementsLogo extends Struct.ComponentSchema {
  collectionName: 'components_elements_logos';
  info: {
    displayName: 'Logo';
  };
  attributes: {
    image: Schema.Attribute.Media<'images'>;
    logoText: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'blocks.landing-page': BlocksLandingPage;
      'elements.link': ElementsLink;
      'elements.logo': ElementsLogo;
    }
  }
}
