export interface SettingApiItem {
  id: string;
  key: string;
  value: string;
  createdAt?: string;
  updatedAt?: string | null;
}

export interface UpdateSettingPayload {
  id: string;
  key: string;
  value: string;
}

export type PredefinedSettingKey =
  | "contact.phone"
  | "contact.email"
  | "contact.office"
  | "contact.workingHours"
  | "contact.whatsapp"
  | "contact.mapEmbedUrl"
  | "contact.mapExternalUrl"
  | "social.facebook"
  | "social.instagram"
  | "social.twitter"
  | "social.tiktok"
  | "footer.brandName"
  | "footer.copyrightYear";

export interface PredefinedSettingDefinition {
  key: PredefinedSettingKey;
  label: string;
  group: "Contact & Direct Reach" | "Social & Footer";
  inputType: "text" | "email" | "url" | "tel";
  defaultValue: string;
  description: string;
}

export const PREDEFINED_SETTINGS: PredefinedSettingDefinition[] = [
  {
    key: "contact.phone",
    label: "Phone Number",
    group: "Contact & Direct Reach",
    inputType: "tel",
    defaultValue: "+20 123 456 7890",
    description: "Displayed on the Contact page and used for tel: links.",
  },
  {
    key: "contact.email",
    label: "Email Address",
    group: "Contact & Direct Reach",
    inputType: "email",
    defaultValue: "info@bellevuetravel.com",
    description: "Displayed on the Contact page and used for mailto: links.",
  },
  {
    key: "contact.office",
    label: "Office Address",
    group: "Contact & Direct Reach",
    inputType: "text",
    defaultValue: "Red Sea Coast: Hurghada Promenade, Egypt",
    description: "Displayed in the Office card on the Contact page.",
  },
  {
    key: "contact.workingHours",
    label: "Working Hours",
    group: "Contact & Direct Reach",
    inputType: "text",
    defaultValue: "Monday - Saturday: 9:00 AM - 9:00 PM",
    description: "Displayed in the Working Hours card on the Contact page.",
  },
  {
    key: "contact.whatsapp",
    label: "WhatsApp Concierge Number",
    group: "Contact & Direct Reach",
    inputType: "tel",
    defaultValue: "201004829104",
    description: "Digits only with country code for wa.me links across the site.",
  },
  {
    key: "contact.mapEmbedUrl",
    label: "Google Maps Embed URL",
    group: "Contact & Direct Reach",
    inputType: "url",
    defaultValue:
      "https://maps.google.com/maps?q=Hurghada%20Promenade%20Road,%20Hurghada,%20Red%20Sea,%20Egypt&t=&z=14&ie=UTF8&iwloc=&output=embed",
    description: "Iframe src URL used on the Contact page map.",
  },
  {
    key: "contact.mapExternalUrl",
    label: "Google Maps External URL",
    group: "Contact & Direct Reach",
    inputType: "url",
    defaultValue:
      "https://www.google.com/maps/search/?api=1&query=Hurghada+Promenade+Road+Sea+View+Plaza+Red+Sea+Egypt",
    description: "External link for the Open in Google Maps button.",
  },
  {
    key: "social.facebook",
    label: "Facebook URL",
    group: "Social & Footer",
    inputType: "url",
    defaultValue: "https://facebook.com",
    description: "Facebook social link in the website footer.",
  },
  {
    key: "social.instagram",
    label: "Instagram URL",
    group: "Social & Footer",
    inputType: "url",
    defaultValue: "https://instagram.com",
    description: "Instagram social link in the website footer.",
  },
  {
    key: "social.twitter",
    label: "X (Twitter) URL",
    group: "Social & Footer",
    inputType: "url",
    defaultValue: "https://x.com",
    description: "X / Twitter social link in the website footer.",
  },
  {
    key: "social.tiktok",
    label: "TikTok URL",
    group: "Social & Footer",
    inputType: "url",
    defaultValue: "https://tiktok.com",
    description: "TikTok social link in the website footer.",
  },
  {
    key: "footer.brandName",
    label: "Footer Brand Name",
    group: "Social & Footer",
    inputType: "text",
    defaultValue: "Bellevue Travel",
    description: "Brand title displayed in the footer.",
  },
  {
    key: "footer.copyrightYear",
    label: "Footer Copyright Year",
    group: "Social & Footer",
    inputType: "text",
    defaultValue: "2026",
    description: "Year shown in the footer copyright notice.",
  },
];

export const PREDEFINED_SETTING_DEFAULTS: Record<PredefinedSettingKey, string> =
  PREDEFINED_SETTINGS.reduce(
    (acc, item) => {
      acc[item.key] = item.defaultValue;
      return acc;
    },
    {} as Record<PredefinedSettingKey, string>
  );
