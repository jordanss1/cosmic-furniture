import {
  mysqlTable,
  int,
  varchar,
  json,
  boolean,
  primaryKey,
  foreignKey,
  index,
  uniqueIndex,
} from "drizzle-orm/mysql-core";

export const productModelPromo = mysqlTable("product_model_promo", {
  id: int().autoincrement().primaryKey(),
  heading: varchar({ length: 250 }).notNull(),
  eyebrow: varchar({ length: 100 }).notNull(),
  image: varchar({ length: 100 }).notNull(),
});

export const productFeatureAssignments = mysqlTable(
  "product_feature_assignments",
  {
    productId: int("product_id").notNull(),
    featureId: int("feature_id").notNull(),
  },
  (table) => [
    primaryKey({ columns: [table.productId, table.featureId] }),
    index("feature_id").on(table.featureId),
    foreignKey({
      columns: [table.productId],
      foreignColumns: [product.id],
      name: "product_feature_assignments_ibfk_1",
    }),
    foreignKey({
      columns: [table.featureId],
      foreignColumns: [productFeature.id],
      name: "product_feature_assignments_ibfk_2",
    }),
  ],
);

export const productImage = mysqlTable(
  "product_image",
  {
    id: int().autoincrement().primaryKey(),
    productId: int("product_id").notNull(),
    wide: varchar({ length: 500 }).notNull(),
    tall: varchar({ length: 500 }).notNull(),
    position: int().notNull(),
    isDefault: boolean("is_default").default(false).notNull(),
  },
  (table) => [
    uniqueIndex("product_image_index_1").on(table.productId, table.position),
    foreignKey({
      columns: [table.productId],
      foreignColumns: [product.id],
      name: "product_image_ibfk_1",
    }),
  ],
);

export const productVideo = mysqlTable(
  "product_video",
  {
    id: int().autoincrement().primaryKey(),
    src: varchar({ length: 500 }).notNull(),
    productId: int("product_id").notNull(),
    position: int().notNull(),
    isDefault: boolean("is_default").default(false).notNull(),
  },
  (table) => [
    uniqueIndex("product_video_index_1").on(table.productId, table.position),
    foreignKey({
      columns: [table.productId],
      foreignColumns: [product.id],
      name: "product_video_ibfk_1",
    }),
  ],
);

export const category = mysqlTable(
  "category",
  {
    id: int().autoincrement().primaryKey(),
    name: varchar({ length: 100 }).notNull(),
    description: varchar({ length: 250 }).notNull(),
    slug: varchar({ length: 100 }).notNull(),
    metaTitle: varchar("meta_title", { length: 70 }).notNull(),
    metaDescription: varchar("meta_description", { length: 160 }).notNull(),
    ogImage: varchar("og_image", { length: 500 }).notNull(),
  },
  (table) => [uniqueIndex("slug").on(table.slug)],
);

export const product = mysqlTable(
  "product",
  {
    id: int().autoincrement().primaryKey(),
    modelId: int("model_id").notNull(),
    name: varchar({ length: 250 }).notNull(),
    slug: varchar({ length: 100 }).notNull(),
    shortDescription: varchar("short_description", { length: 250 }).notNull(),
    longDescription: varchar("long_description", { length: 400 }).notNull(),
    price: int().notNull(),
    badges: json(),
    benefits: json().notNull(),
    metaTitle: varchar("meta_title", { length: 70 }).notNull(),
    metaDescription: varchar("meta_description", { length: 160 }).notNull(),
    ogImage: varchar("og_image", { length: 500 }).notNull(),
    unitsSold: int("units_sold").default(0).notNull(),
  },
  (table) => [
    uniqueIndex("slug").on(table.slug),
    index("product_index_0").on(table.modelId),
    index("product_index_1").on(table.price),
    foreignKey({
      columns: [table.modelId],
      foreignColumns: [productModel.id],
      name: "product_ibfk_1",
    }),
  ],
);

export const productFeature = mysqlTable(
  "product_feature",
  {
    id: int().autoincrement().primaryKey(),
    name: varchar({ length: 100 }).notNull(),
    label: varchar({ length: 100 }).notNull(),
    image: varchar({ length: 100 }).notNull(),
  },
  (table) => [uniqueIndex("name").on(table.name)],
);

export const productModel = mysqlTable(
  "product_model",
  {
    id: int().autoincrement().primaryKey(),
    name: varchar({ length: 100 }).notNull(),
    promoId: int("promo_id").notNull(),
    eyebrow: varchar({ length: 100 }).notNull(),
    label: varchar({ length: 100 }).default("").notNull(),
  },
  (table) => [
    uniqueIndex("name").on(table.name),
    foreignKey({
      columns: [table.promoId],
      foreignColumns: [productModelPromo.id],
      name: "fk_product_model_promo",
    }),
  ],
);

export const productModelCategory = mysqlTable(
  "product_model_category",
  {
    productModelId: int("product_model_id").notNull(),
    categoryId: int("category_id").notNull(),
  },
  (table) => [
    primaryKey({ columns: [table.productModelId, table.categoryId] }),
    index("idx_category_id").on(table.categoryId),
    foreignKey({
      columns: [table.categoryId],
      foreignColumns: [category.id],
      name: "fk_pmc_category",
    }).onDelete("cascade"),
    foreignKey({
      columns: [table.productModelId],
      foreignColumns: [productModel.id],
      name: "fk_pmc_product_model",
    }).onDelete("cascade"),
  ],
);
