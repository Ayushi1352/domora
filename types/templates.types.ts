export interface ThemeFonts {
  primary: string;
  display: string;
}

export interface ThemeData {
  fonts: ThemeFonts;
}

export interface SiteMetadataData {
  title: string;
  description: string;
  lang: string;
}

export interface LinkItem {
  id: string;
  label: string;
  url: string;
}

export interface ContactItem {
  id: string;
  icon: string;
  title: string;
  lines: string[];
  url?: string;
}

export interface SocialLink {
  id: string;
  icon: string;
  label: string;
  url: string;
}

export interface CompanyData {
  logo: string;
  logoLight: string;
  logoAlt: string;
  logoWidth: number;
  logoHeight: number;
  contactItems: ContactItem[];
}

export interface FooterLinkGroup {
  id: string;
  title: string;
  linkIds: string[];
}

export interface FooterData {
  description: string;
  socialLabel: string;
  socialLinks: SocialLink[];
  linkGroups: FooterLinkGroup[];
  contactTitle: string;
  contactIds: string[];
  copyrightText: string;
  poweredBy: {
    label: string;
    url: string;
  };
}

export interface HeaderData {
  logoUrl: string;
  homeLabel: string;
  navLinks: LinkItem[];
  buttonText: string;
  buttonUrl: string;
  mainNavLabel: string;
  mobileNavLabel: string;
  openMenuLabel: string;
  closeMenuLabel: string;
}

export interface SelectOption {
  value: string;
  label: string;
}

export interface StatItem {
  id: string;
  value: string;
  label: string;
}

export interface HeroData {
  id: string;
  titleTop: string;
  titleAccent: string;
  description: string;
  primaryButton: {
    text: string;
    url: string;
  };
  secondaryButton: {
    text: string;
    url: string;
  };
  stats: StatItem[];
  badge: {
    icon: string;
    value: string;
    label: string;
  };
  image: string;
  imageAlt: string;
}

export interface FeatureItem {
  id: string;
  icon: string;
  title: string;
  text: string;
}

export interface AboutData {
  id: string;
  label: string;
  titleTop: string;
  titleAccent: string;
  description: string;
  features: FeatureItem[];
  badge: {
    value: string;
    label: string;
  };
  primaryImage: string;
  primaryImageAlt: string;
  secondaryImage: string;
  secondaryImageAlt: string;
}

export interface PropertyFeature {
  id: string;
  icon: string;
  text: string;
}

export interface PropertyItem {
  id: string;
  status: string;
  statusLabel: string;
  category: string;
  location: string;
  title: string;
  address: string;
  price: string;
  priceSuffix?: string;
  features: PropertyFeature[];
  image: string;
  imageAlt: string;
}

export interface PropertiesData {
  id: string;
  label: string;
  titleTop: string;
  titleAccent: string;
  description: string;
  filtersLabel: string;
  typeOptions: SelectOption[];
  searchLabel: string;
  resetLabel: string;
  emptyText: string;
  detailsText: string;
  detailsUrl: string;
  items: PropertyItem[];
}

export interface ProcessData {
  id: string;
  label: string;
  titleTop: string;
  titleAccent: string;
  description: string;
  stepLabel: string;
  items: FeatureItem[];
}

export interface LocationItem {
  id: string;
  title: string;
  text: string;
  image: string;
  imageAlt: string;
}

export interface LocationsData {
  id: string;
  label: string;
  titleTop: string;
  titleAccent: string;
  description: string;
  buttonText: string;
  resultsUrl: string;
  items: LocationItem[];
}

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  role: string;
  stars: number;
  image: string;
  imageAlt: string;
}

export interface TestimonialsData {
  id: string;
  label: string;
  titleTop: string;
  titleAccent: string;
  ratingLabel: string;
  showLabel: string;
  previousLabel: string;
  nextLabel: string;
  items: TestimonialItem[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface FaqData {
  id: string;
  label: string;
  titleTop: string;
  titleAccent: string;
  description: string;
  help: {
    icon: string;
    title: string;
    text: string;
    buttonText: string;
    buttonContactId: string;
    buttonIcon: string;
  };
  items: FaqItem[];
}

export interface FormField {
  placeholder: string;
  icon: string;
}

export interface EnquiryFormData {
  fields: {
    name: FormField;
    phone: FormField;
    email: FormField;
    interest: FormField;
    budget: FormField;
    message: FormField;
  };
  interestOptions: string[];
  budgetOptions: string[];
  button: string;
  sending: string;
  note: string;
  successTitle: string;
  success: string;
  closeLabel: string;
}

export interface ContactData {
  id: string;
  label: string;
  titleTop: string;
  titleAccent: string;
  description: string;
  info: {
    title: string;
  };
  form: {
    title: string;
  };
}

interface Variants<T> {
  variants: Record<string, T>;
}

export interface TemplateComponent {
  key: string;
  component: string;
}

export interface DomoraTemplateData {
  common: {
    theme: ThemeData;
    metadata: SiteMetadataData;
    company: CompanyData;
    Footer: FooterData;
  };
  categories: {
    RealEstate: {
      sections: {
        Header?: Variants<HeaderData>;
        Hero?: Variants<HeroData>;
        About?: Variants<AboutData>;
        Properties?: Variants<PropertiesData>;
        Process?: Variants<ProcessData>;
        Locations?: Variants<LocationsData>;
        Testimonials?: Variants<TestimonialsData>;
        Faq?: Variants<FaqData>;
        Contact?: Variants<ContactData>;
        EnquiryForm?: Variants<EnquiryFormData>;
      };
      templateComponents: {
        [template: string]: {
          shared: Record<string, string>;
          pages: Record<string, { components: TemplateComponent[] }>;
        };
      };
    };
  };
}
