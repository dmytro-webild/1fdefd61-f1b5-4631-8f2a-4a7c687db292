"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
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
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Services",
          id: "features",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Fort Collins Auto Detailing"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitKpi
      background={{
        variant: "gradient-bars",
      }}
      title="Premium Auto Detailing in Fort Collins"
      description="Restore your vehicle to showroom condition with our expert detailing services. We use professional-grade products and techniques to ensure your car looks its best."
      kpis={[
        {
          value: "500+",
          label: "Cars Detailed",
        },
        {
          value: "100%",
          label: "Satisfaction Guarantee",
        },
        {
          value: "5 Stars",
          label: "Customer Rating",
        },
      ]}
      enableKpiAnimation={true}
      imageSrc="http://img.b2bpic.net/free-photo/closeup-vertical-shot-old-car-front-side_181624-25330.jpg"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/bearded-man-navy-t-shirt-with-closed-eyes-smiling-cheerfully-showing-teeth-standing-orange-wall_141793-81832.jpg",
          alt: "Client 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/excited-bearded-man-looking-surprised-camera-blue-background-attractive-guy-having-eyes-full-happiness_574295-6126.jpg",
          alt: "Client 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/handsome-man-smiling-happy-face-portrait-close-up_53876-143272.jpg",
          alt: "Client 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/handsome-man-outdoors-portrait_158595-3551.jpg",
          alt: "Client 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/happy-overjoyed-woman-rejoicing-her-success_74855-3513.jpg",
          alt: "Client 5",
        },
      ]}
      avatarText="Loved by local car enthusiasts"
      marqueeItems={[
        {
          type: "text",
          text: "Eco-Friendly",
        },
        {
          type: "text",
          text: "Certified Experts",
        },
        {
          type: "text",
          text: "Full Restoration",
        },
        {
          type: "text",
          text: "Mobile Services",
        },
        {
          type: "text",
          text: "Satisfaction Guaranteed",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={true}
      title="Unmatched Quality for Your Vehicle"
      description={[
        "Fort Collins Auto Detailing is dedicated to providing superior care for your vehicle. Our team of experienced detailers understands the importance of meticulous work.",
        "We treat every car as if it were our own, delivering results that exceed expectations every single time.",
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentyNine
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      features={[
        {
          title: "Interior Detail",
          description: "Deep cleaning, shampooing, and leather conditioning for a refreshed cabin.",
          imageSrc: "http://img.b2bpic.net/free-photo/man-polishing-car-inside-car-service_1303-26883.jpg",
          titleImageSrc: "http://img.b2bpic.net/free-photo/restorer-works-ancient-golden-icon_1398-3356.jpg",
          buttonText: "Learn More",
        },
        {
          title: "Exterior Detail",
          description: "Hand wash, clay bar treatment, and hand wax to restore the paint's natural shine.",
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-hand-spraying-powder-paint-vehicle_23-2149878799.jpg",
          titleImageSrc: "http://img.b2bpic.net/free-photo/side-view-ablution-bottle-with-copy-space_23-2148561082.jpg",
          buttonText: "Learn More",
        },
        {
          title: "Full Detail",
          description: "Comprehensive interior and exterior rejuvenation for a complete vehicle overhaul.",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-person-cleaning-car-exterior_23-2148194141.jpg",
          titleImageSrc: "http://img.b2bpic.net/free-vector/mechanic-tools_23-2147506403.jpg",
          buttonText: "Learn More",
        },
        {
          title: "Paint Correction",
          description: "Removal of swirl marks and light scratches to achieve a flawless finish.",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-taking-care-her-modern-car_23-2148510637.jpg",
          titleImageSrc: "http://img.b2bpic.net/free-vector/hand-drawn-car-detailing-logo-design_23-2150020426.jpg",
          buttonText: "Learn More",
        },
        {
          title: "Ceramic Coating",
          description: "Advanced protection against environmental contaminants with a long-lasting gloss.",
          imageSrc: "http://img.b2bpic.net/free-photo/man-polish-car-garage_1157-36590.jpg",
          titleImageSrc: "http://img.b2bpic.net/free-vector/insurance-graphic-design-vector-illustration_24908-54470.jpg",
          buttonText: "Learn More",
        },
      ]}
      title="Our Professional Services"
      description="Tailored detailing solutions for every vehicle type and condition."
    />
  </div>

  <div id="work-process" data-section="work-process">
      <ProductCardFour
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={true}
      products={[
        {
          id: "step-1",
          name: "Book Online",
          price: "1",
          variant: "Step 1",
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-view-image-desk-planner-calendar-laptop_1163-2588.jpg",
        },
        {
          id: "step-2",
          name: "Professional Detailing",
          price: "2",
          variant: "Step 2",
          imageSrc: "http://img.b2bpic.net/free-photo/person-working-car-wrapping_23-2149342625.jpg",
        },
        {
          id: "step-3",
          name: "Enjoy Your Ride",
          price: "3",
          variant: "Step 3",
          imageSrc: "http://img.b2bpic.net/free-photo/man-driving-his-car-using-mobile-phone_1303-31540.jpg",
        },
        {
          id: "step-4",
          name: "Maintenance Plans",
          price: "4",
          variant: "Step 4",
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-pills-arrangement_23-2149080582.jpg",
        },
        {
          id: "step-5",
          name: "Customer Feedback",
          price: "5",
          variant: "Step 5",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-hands-holding-smartphone_23-2149429323.jpg",
        },
        {
          id: "step-6",
          name: "Final Quality Check",
          price: "6",
          variant: "Step 6",
          imageSrc: "http://img.b2bpic.net/free-photo/mechanics-repairing-car-workshop_329181-11856.jpg",
        },
      ]}
      title="How It Works"
      description="Simple steps to get your vehicle sparkling clean."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardThree
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          icon: Award,
          title: "Certified Detailers",
          value: "12",
        },
        {
          id: "m2",
          icon: CheckCircle,
          title: "Completed Jobs",
          value: "1500",
        },
        {
          id: "m3",
          icon: Smile,
          title: "Happy Clients",
          value: "99%",
        },
      ]}
      title="Our Impact"
      description="Proven results for car enthusiasts in the Fort Collins area."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwelve
      useInvertedBackground={true}
      testimonials={[
        {
          id: "t1",
          name: "John Doe",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-white-man-isolated_53876-144251.jpg",
        },
        {
          id: "t2",
          name: "Jane Smith",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-holding-book-close-up_23-2148973429.jpg",
        },
        {
          id: "t3",
          name: "Alex Johnson",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-happy-adult-man-smiling_23-2148531043.jpg",
        },
        {
          id: "t4",
          name: "Michael Brown",
          imageSrc: "http://img.b2bpic.net/free-photo/smiley-woman-posing-her-home_23-2148708980.jpg",
        },
        {
          id: "t5",
          name: "Emily Davis",
          imageSrc: "http://img.b2bpic.net/free-photo/closeup-shot-smiling-young-woman_181624-40759.jpg",
        },
      ]}
      cardTitle="Client Reviews"
      cardTag="Testimonials"
      cardAnimation="slide-up"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "q1",
          title: "How long does a full detail take?",
          content: "Depending on the vehicle size and condition, it typically takes 4-6 hours.",
        },
        {
          id: "q2",
          title: "Do you offer mobile services?",
          content: "Yes, we can perform detailing at your location for added convenience.",
        },
        {
          id: "q3",
          title: "Are your products safe for the environment?",
          content: "We strictly use eco-friendly and high-quality products.",
        },
      ]}
      title="Frequently Asked Questions"
      description="Common inquiries about our detailing process."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={true}
      title="Get a Free Estimate"
      description="Ready to revitalize your vehicle? Contact us today to discuss your detailing needs."
      inputs={[
        {
          name: "fullName",
          type: "text",
          placeholder: "Full Name",
          required: true,
        },
        {
          name: "email",
          type: "email",
          placeholder: "Email Address",
          required: true,
        },
        {
          name: "phone",
          type: "tel",
          placeholder: "Phone Number",
          required: true,
        },
      ]}
      textarea={{
        name: "message",
        placeholder: "Your message here...",
        rows: 4,
        required: true,
      }}
      imageSrc="http://img.b2bpic.net/free-photo/content-smiley-woman-taking-break-while-working-call-center_23-2149256138.jpg"
      buttonText="Get a Free Estimate"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterSimple
      columns={[
        {
          title: "Quick Links",
          items: [
            {
              label: "Home",
              href: "#hero",
            },
            {
              label: "Services",
              href: "#features",
            },
          ],
        },
        {
          title: "Contact",
          items: [
            {
              label: "Email",
              href: "mailto:info@fc-autodetail.com",
            },
            {
              label: "Phone",
              href: "tel:555-0101",
            },
          ],
        },
      ]}
      bottomLeftText="© 2024 Fort Collins Auto Detailing"
      bottomRightText="All Rights Reserved"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
