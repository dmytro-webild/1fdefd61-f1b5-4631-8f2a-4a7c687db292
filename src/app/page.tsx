"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureCardTwentyNine from '@/components/sections/feature/featureCardTwentyNine/FeatureCardTwentyNine';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import HeroSplitKpi from '@/components/sections/hero/HeroSplitKpi';
import MetricCardThree from '@/components/sections/metrics/MetricCardThree';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import TestimonialCardTwelve from '@/components/sections/testimonial/TestimonialCardTwelve';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';
import { Award, CheckCircle, Smile } from "lucide-react";
import ButtonShiftHover from '@/components/button/ButtonShiftHover/ButtonShiftHover';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="icon-arrow"
        defaultTextAnimation="reveal-blur"
        borderRadius="soft"
        contentWidth="mediumSmall"
        sizing="mediumLarge"
        background="floatingGradient"
        cardStyle="layered-gradient"
        primaryButtonStyle="shadow"
        secondaryButtonStyle="solid"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        { name: "Home", id: "hero" },
        { name: "About", id: "about" },
        { name: "Services", id: "features" },
      ]}
      brandName="Premium Auto Detailing"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitKpi
      background={{ variant: "gradient-bars" }}
      title="Professional Auto Detailing"
      description="We restore your vehicle to showroom condition using expert techniques and premium products. Experience the difference of a truly clean ride."
      kpis={[
        { value: "500+", label: "Cars Detailed" },
        { value: "100%", label: "Satisfaction" },
        { value: "5 Stars", label: "Rated Quality" },
      ]}
      enableKpiAnimation={true}
      imageSrc="http://img.b2bpic.net/free-photo/closeup-vertical-shot-old-car-front-side_181624-25330.jpg"
      mediaAnimation="slide-up"
      buttons={[{ text: "Schedule Now", href: "https://tally.so/r/aQjogy" }]}
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={true}
      title="Quality You Can Trust"
      description={[
        "Our expert detailers are dedicated to precision, providing superior care for your vehicle to ensure it maintains its peak condition.",        "Every vehicle receives meticulous attention, delivering results that redefine clean."]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentyNine
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      features={[
        { title: "Interior Detail", description: "Deep cleaning and leather rejuvenation.", imageSrc: "http://img.b2bpic.net/free-photo/man-polishing-car-inside-car-service_1303-26883.jpg", titleImageSrc: "http://img.b2bpic.net/free-photo/restorer-works-ancient-golden-icon_1398-3356.jpg", buttonText: "Schedule Now", buttonHref: "https://tally.so/r/aQjogy" },
        { title: "Exterior Detail", description: "Hand wash and professional paint care.", imageSrc: "http://img.b2bpic.net/free-photo/high-angle-hand-spraying-powder-paint-vehicle_23-2149878799.jpg", titleImageSrc: "http://img.b2bpic.net/free-photo/side-view-ablution-bottle-with-copy-space_23-2148561082.jpg", buttonText: "Schedule Now", buttonHref: "https://tally.so/r/aQjogy" },
        { title: "Full Detail", description: "Complete interior and exterior overhaul.", imageSrc: "http://img.b2bpic.net/free-photo/close-up-person-cleaning-car-exterior_23-2148194141.jpg", titleImageSrc: "http://img.b2bpic.net/free-vector/mechanic-tools_23-2147506403.jpg", buttonText: "Schedule Now", buttonHref: "https://tally.so/r/aQjogy" },
      ]}
      title="Our Services"
      description="Tailored care for your vehicle's specific needs."
    />
  </div>

  <div id="work-process" data-section="work-process">
      <ProductCardFour
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={true}
      products={[
        { id: "s1", name: "Select Service", price: "1", variant: "Step 1", imageSrc: "http://img.b2bpic.net/free-photo/high-angle-view-image-desk-planner-calendar-laptop_1163-2588.jpg" },
        { id: "s2", name: "Book Appointment", price: "2", variant: "Step 2", imageSrc: "http://img.b2bpic.net/free-photo/person-working-car-wrapping_23-2149342625.jpg" },
        { id: "s3", name: "Enjoy Your Ride", price: "3", variant: "Step 3", imageSrc: "http://img.b2bpic.net/free-photo/man-driving-his-car-using-mobile-phone_1303-31540.jpg" },
      ]}
      title="Process"
      description="Simple, direct steps to your freshly detailed car."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardThree
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      metrics={[
        { id: "m1", icon: Award, title: "Certified Pros", value: "12" },
        { id: "m2", icon: CheckCircle, title: "Jobs Completed", value: "1500" },
        { id: "m3", icon: Smile, title: "Happy Clients", value: "99%" },
      ]}
      title="Our Standards"
      description="Proven commitment to professional detailing."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwelve
      useInvertedBackground={true}
      testimonials={[
        { id: "t1", name: "John D.", imageSrc: "http://img.b2bpic.net/free-photo/portrait-white-man-isolated_53876-144251.jpg" },
        { id: "t2", name: "Sarah K.", imageSrc: "http://img.b2bpic.net/free-photo/woman-holding-book-close-up_23-2148973429.jpg" },
      ]}
      cardTitle="Customer Stories"
      cardTag="Reviews"
      cardAnimation="slide-up"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        { id: "q1", title: "How long does it take?", content: "Typically 4-6 hours depending on your vehicle needs." },
        { id: "q2", title: "Do you offer mobile service?", content: "Yes, we bring our expertise directly to you." },
      ]}
      title="FAQs"
      description="Common questions about our detailing services."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
    <div className="flex flex-col items-center justify-center py-24 px-6">
        <h2 className="text-4xl font-bold mb-8">Ready to get started?</h2>
        <ButtonShiftHover 
            text="Schedule Now"
            href="https://tally.so/r/aQjogy"
        />
    </div>
  </div>

  <div id="footer" data-section="footer">
      <FooterSimple
      columns={[
        { title: "Quick Links", items: [{ label: "Home", href: "#hero" }, { label: "Services", href: "#features" }] },
        { title: "Contact", items: [{ label: "Schedule Now", href: "https://tally.so/r/aQjogy" }] },
      ]}
      bottomLeftText="© 2024 Auto Detailing Service"
      bottomRightText="All Rights Reserved"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}