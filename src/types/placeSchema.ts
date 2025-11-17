import {z} from "zod";

// API fields retrieved from
// https://docs.foursquare.com/developer/reference/place-search
export const PlaceSearchArgumentsSchema = z.object({
    query: z.string(),
    near: z.string(),
    min_price: z.int32().optional(),
    max_price: z.int32().optional(),
    open_now: z.boolean().default(true),
    sort: z.enum(["RELEVANCE", "RATING", "DISTANCE", "POPULARITY"]).default("RELEVANCE"),
    limit: z.int32().max(50).default(10)
});

export type PlaceSearchArguments = z.infer<typeof PlaceSearchArgumentsSchema>;

const IconSchema = z.object({
  prefix: z.string().url(),
  suffix: z.string().startsWith('.'),
});

const CategorySchema = z.object({
  fsq_category_id: z.string(),
  name: z.string(),
  short_name: z.string(),
  plural_name: z.string(),
  icon: IconSchema,
});

const ExtendedLocationSchema = z.object({
  dma: z.string(),
  census_block_id: z.string(),
});

const LocationSchema = z.object({
  address: z.string(),
  locality: z.string(),
  region: z.string(),
  postcode: z.string(),
  country: z.string(),
  formatted_address: z.string(),
});

const SocialMediaSchema = z.object({
  facebook_id: z.string().optional()
});

const HoursClass = z.object({
  display: z.string(),
  is_local_holiday: z.string(),
  open_now: z.string(),
  regular: z.object({
    close: z.string(),
    day: z.number(),
    open: z.string()
  })
});

export const PlaceDetailSchema = z.object({
  fsq_place_id: z.string(),
  latitude: z.number().min(-90).max(90),
  longitude: z.number().min(-180).max(180),
  categories: z.array(CategorySchema),
  chains: z.array(z.object()).optional(),
  date_created: z.string().date(),
  date_refreshed: z.string().date(),
  distance: z.number().int().nonnegative(),
  email: z.email().optional(),
  extended_location: ExtendedLocationSchema,
  link: z.string().optional(),
  location: LocationSchema,
  name: z.string(),
  rating: z.number().optional(),
  placemaker_url: z.string().url(),
  related_places: z.object().optional(),
  social_media: z.object<{ readonly [key: string]: string }>({}),
  tel: z.string(),
  website: z.string().optional(), // apparently there are cases where websites are not formatted as valid URLs
  hours: HoursClass.optional()
});

export type PlaceDetail = z.infer<typeof PlaceDetailSchema>;

export const PlaceDetailsSchema = z.object({
  results: z.array(PlaceDetailSchema)
});