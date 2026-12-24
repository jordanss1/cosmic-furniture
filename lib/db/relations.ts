import { defineRelations } from "drizzle-orm";
import * as schema from "./schema";

export const relations = defineRelations(schema, (r) => ({
  product: {
    productFeatures: r.many.productFeature({
      from: r.product.id.through(r.productFeatureAssignments.productId),
      to: r.productFeature.id.through(r.productFeatureAssignments.featureId),
    }),
    productFeatureAssignments: r.many.productFeatureAssignments(),
    productImages: r.many.productImage(),
    productVideos: r.many.productVideo(),
    productModel: r.one.productModel({
      from: r.product.modelId,
      to: r.productModel.id,
    }),
  },
  productFeature: {
    products: r.many.product(),
    productFeatureAssignments: r.many.productFeatureAssignments(),
  },
  productFeatureAssignments: {
    product: r.one.product({
      from: r.productFeatureAssignments.productId,
      to: r.product.id,
    }),
    productFeature: r.one.productFeature({
      from: r.productFeatureAssignments.featureId,
      to: r.productFeature.id,
    }),
  },
  productImage: {
    product: r.one.product({
      from: r.productImage.productId,
      to: r.product.id,
    }),
  },
  productVideo: {
    product: r.one.product({
      from: r.productVideo.productId,
      to: r.product.id,
    }),
  },
  productModel: {
    products: r.many.product(),
    productModelPromo: r.one.productModelPromo({
      from: r.productModel.promoId,
      to: r.productModelPromo.id,
    }),
    categories: r.many.category({
      from: r.productModel.id.through(r.productModelCategory.productModelId),
      to: r.category.id.through(r.productModelCategory.categoryId),
    }),
    productModelCategories: r.many.productModelCategory(),
  },
  productModelPromo: {
    productModels: r.many.productModel(),
  },
  category: {
    productModels: r.many.productModel({
      from: r.category.id.through(r.productModelCategory.categoryId),
      to: r.productModel.id.through(r.productModelCategory.productModelId),
    }),
    productModelCategories: r.many.productModelCategory(),
  },
  productModelCategory: {
    category: r.one.category({
      from: r.productModelCategory.categoryId,
      to: r.category.id,
    }),
    productModel: r.one.productModel({
      from: r.productModelCategory.productModelId,
      to: r.productModel.id,
    }),
  },
}));
