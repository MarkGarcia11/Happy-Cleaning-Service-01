/**
 * Local image registry.
 *
 * Every photograph used by the website is physically stored inside this
 * project (src/assets/images/...) and bundled at build time. No remote,
 * sandbox or temporary URLs are referenced anywhere.
 *
 * - "real/*"      : actual project photography from happydeepcleaning.com
 * - other folders : premium illustrative photography bundled with the project
 */
import heroOffice from "../assets/images/hero/commercial-office-hero.webp";
import officeCleaningTeam from "../assets/images/commercial/office-cleaning-team.webp";
import corporateWorkspace from "../assets/images/corporate/corporate-workspace.webp";
import medicalFacility from "../assets/images/medical/medical-facility-cleaning.webp";
import postConstruction from "../assets/images/construction/post-construction-cleaning.webp";
import civicBuilding from "../assets/images/government/civic-building.webp";
import residentialLiving from "../assets/images/residential/residential-living.webp";
import airbnbRental from "../assets/images/residential/airbnb-rental.webp";
import deepCleanKitchen from "../assets/images/backgrounds/deep-clean-kitchen.webp";

import realKitchen from "../assets/images/real/real-kitchen-clean.webp";
import realBedroomLiving from "../assets/images/real/real-bedroom-living.webp";
import realLivingSpace from "../assets/images/real/real-living-space.webp";
import realDeepKitchen from "../assets/images/real/real-deep-clean-kitchen.webp";
import realDeepLiving from "../assets/images/real/real-deep-clean-living.webp";
import realDeepBath from "../assets/images/real/real-deep-clean-bath.webp";
import realOffice from "../assets/images/real/real-office-cleaning.webp";
import realBreakroom from "../assets/images/real/real-breakroom.webp";
import realAirbnbLiving from "../assets/images/real/real-airbnb-living.webp";
import realAirbnbBedroom from "../assets/images/real/real-airbnb-bedroom.webp";
import realAirbnbBath from "../assets/images/real/real-airbnb-bath.webp";

export const img = {
  heroOffice,
  officeCleaningTeam,
  corporateWorkspace,
  medicalFacility,
  postConstruction,
  civicBuilding,
  residentialLiving,
  airbnbRental,
  deepCleanKitchen,
  realKitchen,
  realBedroomLiving,
  realLivingSpace,
  realDeepKitchen,
  realDeepLiving,
  realDeepBath,
  realOffice,
  realBreakroom,
  realAirbnbLiving,
  realAirbnbBedroom,
  realAirbnbBath,
};

export type GalleryCategory = "commercial" | "residential" | "specialized" | "real";

export interface GalleryItem {
  src: string;
  alt: string;
  title: string;
  category: Exclude<GalleryCategory, "all">;
  origin: "actual" | "illustrative";
  tall?: boolean;
}

export const galleryItems: GalleryItem[] = [
  {
    src: realOffice,
    alt: "Happy Cleaning Service team cleaning an office workspace",
    title: "Office cleaning in progress",
    category: "real",
    origin: "actual",
  },
  {
    src: realKitchen,
    alt: "Residential kitchen cleaned and sanitized by Happy Cleaning Service",
    title: "Residential kitchen detail",
    category: "real",
    origin: "actual",
  },
  {
    src: realAirbnbLiving,
    alt: "Vacation rental living area prepared for guests",
    title: "Vacation rental turnover",
    category: "real",
    origin: "actual",
  },
  {
    src: realBedroomLiving,
    alt: "Bedroom and living area after a professional clean",
    title: "Bedroom & living areas",
    category: "real",
    origin: "actual",
  },
  {
    src: realDeepKitchen,
    alt: "Deep-cleaned kitchen with spotless appliances",
    title: "Deep clean — kitchen",
    category: "real",
    origin: "actual",
  },
  {
    src: realDeepBath,
    alt: "Bathroom sanitized during a deep cleaning service",
    title: "Deep clean — bathroom",
    category: "real",
    origin: "actual",
  },
  {
    src: realBreakroom,
    alt: "Office break room cleaned and restocked",
    title: "Break room service",
    category: "real",
    origin: "actual",
    tall: true,
  },
  {
    src: realAirbnbBedroom,
    alt: "Vacation rental bedroom with fresh linens",
    title: "Guest-ready linens",
    category: "real",
    origin: "actual",
  },
  {
    src: realAirbnbBath,
    alt: "Vacation rental bathroom cleaned and restocked between guests",
    title: "Turnover — bathroom detail",
    category: "real",
    origin: "actual",
  },
  {
    src: officeCleaningTeam,
    alt: "Professionals disinfecting desks in a modern open-plan office",
    title: "Open-plan office care",
    category: "commercial",
    origin: "illustrative",
  },
  {
    src: corporateWorkspace,
    alt: "Pristine executive boardroom in a corporate office",
    title: "Executive boardroom",
    category: "commercial",
    origin: "illustrative",
    tall: true,
  },
  {
    src: medicalFacility,
    alt: "Bright, disinfected healthcare examination room",
    title: "Healthcare environment",
    category: "specialized",
    origin: "illustrative",
  },
  {
    src: postConstruction,
    alt: "Post-construction cleanup of a newly renovated home",
    title: "Post-construction finish",
    category: "specialized",
    origin: "illustrative",
  },
  {
    src: civicBuilding,
    alt: "Polished civic building interior",
    title: "Institutional interiors",
    category: "specialized",
    origin: "illustrative",
  },
  {
    src: residentialLiving,
    alt: "Sunlit Los Angeles living room after professional cleaning",
    title: "Residential living space",
    category: "residential",
    origin: "illustrative",
    tall: true,
  },
  {
    src: airbnbRental,
    alt: "Styled boutique vacation rental bedroom",
    title: "Boutique rental suite",
    category: "residential",
    origin: "illustrative",
  },
  {
    src: deepCleanKitchen,
    alt: "Spotless kitchen after a deep cleaning service",
    title: "Deep-clean kitchen sparkle",
    category: "residential",
    origin: "illustrative",
  },
];