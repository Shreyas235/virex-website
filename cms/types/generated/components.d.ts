import type { Schema, Struct } from '@strapi/strapi';

export interface ProductConstruction extends Struct.ComponentSchema {
  collectionName: 'components_product_constructions';
  info: {
    displayName: 'Construction';
    icon: 'layer-group';
  };
  attributes: {
    armourShielding: Schema.Attribute.String;
    conductorClassStranding: Schema.Attribute.String;
    conductorMaterial: Schema.Attribute.String;
    coreCount: Schema.Attribute.String;
    insulation: Schema.Attribute.String;
    sheath: Schema.Attribute.String;
  };
}

export interface ProductSpecRow extends Struct.ComponentSchema {
  collectionName: 'components_product_spec_rows';
  info: {
    displayName: 'Spec row';
    icon: 'table';
  };
  attributes: {
    cores: Schema.Attribute.String;
    length: Schema.Attribute.String;
    notes: Schema.Attribute.String;
    overallDiameter: Schema.Attribute.String;
    ratedVoltage: Schema.Attribute.String;
    sizeMm2: Schema.Attribute.String;
    temperatureRange: Schema.Attribute.String;
  };
}

export interface SharedSeo extends Struct.ComponentSchema {
  collectionName: 'components_shared_seos';
  info: {
    displayName: 'SEO';
    icon: 'search';
  };
  attributes: {
    canonicalUrl: Schema.Attribute.String;
    metaDescription: Schema.Attribute.Text &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 170;
      }>;
    metaTitle: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 70;
      }>;
    noIndex: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    ogImage: Schema.Attribute.Media<'images'>;
  };
}

declare module '@strapi/strapi' {
  export namespace Public {
    export interface ComponentSchemas {
      'product.construction': ProductConstruction;
      'product.spec-row': ProductSpecRow;
      'shared.seo': SharedSeo;
    }
  }
}
