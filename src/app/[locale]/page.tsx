import type { Metadata } from "next";
import { getCompanyInfo, getSectionMap } from "@/lib/api";
import { HOME_SECTIONS } from "@/content/page-sections";
import { asLocale } from "@/lib/i18n";
import type { LocaleParams } from "@/types/next";
import { buildMetadata } from "@/lib/seo";
import { pageSeo } from "@/content/seo";
import HomeBanner from "@/components/sections/home/HomeBanner";
import HeromainPage from "@/components/sections/home/HomeHero";
import WhatCoolingTower from "@/components/sections/home/WhatCoolingTower";
import Process from "@/components/sections/home/HomeProcess";
import ProCleaning from "@/components/sections/home/ProCleaning";
import HomeService from "@/components/sections/home/HomeService";
import HomeContact from "@/components/sections/home/HomeContact";
import { companyContactSection } from "@/lib/company-contact";
import HomeAgent from "@/components/sections/home/HomeAgent";
import HomeCustomer from "@/components/sections/home/HomeCustomer";
import ImageSlide from "@/components/sections/home/ImageSlide";
import FacebookSection from "@/components/sections/home/FacebookSection";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const locale = asLocale((await params).locale);
  return buildMetadata({ locale, path: "", ...pageSeo.home[locale] });
}

// หน้า Home หลัก
export default async function HomeMainPage({ params }: LocaleParams) {
  const locale = asLocale((await params).locale);
  const {
    banner: bannerSection,
    hero: heroSection,
    whatCoolingTower: whatCoolingTowerSection,
    cause: causeSection,
    process: processSection,
    proCleaning: proCleaningSection,
    homeService: homeServiceSection,
    agent: agentSection,
    customer: customerSection,
    imageSlideLR: imageSlideLRSec,
    imageSlideRL: imageSlideRLSec,
    productImage: productImageSection,
  } = await getSectionMap(HOME_SECTIONS);
  const companyInfo = await getCompanyInfo();

  return (
    <div className="bg-black">
      <HomeBanner locale={locale} banner={bannerSection} />
      <HeromainPage locale={locale} herodata={heroSection} />
      <WhatCoolingTower
        locale={locale}
        whatCoolingTowerData={whatCoolingTowerSection}
        causeData={causeSection}
        productImageData={productImageSection}
      />
      <Process locale={locale} processData={processSection} />
      <ProCleaning locale={locale} proCleaningdata={proCleaningSection} />
      <ImageSlide locale={locale} imageSlideLRData={imageSlideLRSec} imageSlideRLData={imageSlideRLSec} />
      <HomeService locale={locale} homeServiceData={homeServiceSection} />
      <HomeAgent locale={locale} agentData={agentSection} />
      <HomeCustomer locale={locale} customerData={customerSection} />
      <HomeContact locale={locale} homeContactData={companyContactSection(companyInfo)} />
    </div>
  );
}
