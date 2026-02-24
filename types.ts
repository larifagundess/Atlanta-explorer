export type Category = "top" | "events" | "food" | "outdoor" | "nightlife" | "neighborhoods";
export type WhenTag = "tonight" | "weekend" | "anytime";

export type GuideItem = {
  id: string;
  title: string;
  category: Category;
  area: string;
  when: WhenTag;
  dateStart: string | null;
  dateEnd: string | null;
  tags: string[];
  desc: string;
  image: string;
  links: { maps: string; details: string | null };
};

export type WeekGuide = {
  weekRange: string;
  lastUpdated: string;
  city: string;
  heroTitle: string;
  heroSubtitle: string;
  heroImage: string;
  areas: string[];
  items: GuideItem[];
};
