"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardTwentyFive from '@/components/sections/feature/FeatureCardTwentyFive';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import HeroBillboardScroll from '@/components/sections/hero/HeroBillboardScroll';
import MediaAbout from '@/components/sections/about/MediaAbout';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardSixteen from '@/components/sections/testimonial/TestimonialCardSixteen';
import { MessageCircle, Shield, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-stagger"
        defaultTextAnimation="reveal-blur"
        borderRadius="soft"
        contentWidth="smallMedium"
        sizing="medium"
        background="grid"
        cardStyle="soft-shadow"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="layered"
        headingFontWeight="bold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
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
          name: "Products",
          id: "products",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="USA Buy Pro"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardScroll
      background={{
        variant: "gradient-bars",
      }}
      title="Premium Goods, Directly to You."
      description="USA Buy Pro delivers high-quality products with fast shipping and unparalleled customer service. Your trusted partner for modern living."
      tag="Trusted Marketplace"
      buttons={[
        {
          text: "Shop Now",
          href: "#products",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/male-administrator-uses-green-screen-tablet-explore-new-growth-strategy_482257-126533.jpg?_wi=1"
    />
  </div>

  <div id="about" data-section="about">
      <MediaAbout
      useInvertedBackground={false}
      title="Why USA Buy Pro?"
      description="We believe in transparency, quality, and speed. Our mission is to bridge the gap between premium manufacturers and our valued customers across the country."
      imageSrc="http://img.b2bpic.net/free-photo/colleagues-working-project-together_23-2147807997.jpg?_wi=1"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentyFive
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          title: "Fast Shipping",
          description: "Get your items in record time with our optimized logistics.",
          icon: Zap,
          mediaItems: [
            {
              imageSrc: "http://img.b2bpic.net/free-photo/assortment-delicious-fresh-vegetable_23-2148913335.jpg",
              imageAlt: "Fast shipping logistic processing",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/still-life-unused-bath-bombs_23-2150248921.jpg",
              imageAlt: "Modern distribution center view",
            },
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/male-administrator-uses-green-screen-tablet-explore-new-growth-strategy_482257-126533.jpg?_wi=2",
          imageAlt: "premium product studio shot",
        },
        {
          title: "Quality Assured",
          description: "Every product undergoes strict inspection before it ships.",
          icon: Shield,
          mediaItems: [
            {
              imageSrc: "http://img.b2bpic.net/free-photo/eco-products-concept-with-copy-space_23-2148781895.jpg",
              imageAlt: "Inspection process quality control",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/still-life-tech-device_23-2150722711.jpg",
              imageAlt: "Premium verified products",
            },
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/colleagues-working-project-together_23-2147807997.jpg?_wi=2",
          imageAlt: "premium product studio shot",
        },
        {
          title: "Expert Support",
          description: "Our dedicated team is always ready to assist you.",
          icon: MessageCircle,
          mediaItems: [
            {
              imageSrc: "http://img.b2bpic.net/free-photo/small-business-items-serving-drinks_23-2149458076.jpg",
              imageAlt: "Customer success professional",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/high-angle-beauty-products-arrangement_23-2149249554.jpg",
              imageAlt: "Support communication interface",
            },
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/head-shot-happy-beautiful-young-woman-posing-indoors-looking-camera-smiling_74855-10218.jpg?_wi=1",
          imageAlt: "premium product studio shot",
        },
      ]}
      title="Experience Excellence"
      description="Our platform is designed to provide the best user experience from browsing to checkout."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="four-items-2x2-equal-grid"
      useInvertedBackground={false}
      products={[
        {
          id: "1",
          brand: "ProBrand",
          name: "Smart Device Alpha",
          price: "$129.99",
          rating: 5,
          reviewCount: "128",
          imageSrc: "http://img.b2bpic.net/free-photo/make-up-product-light_52683-105035.jpg",
        },
        {
          id: "2",
          brand: "ProBrand",
          name: "Design Home Item",
          price: "$89.50",
          rating: 4,
          reviewCount: "92",
          imageSrc: "http://img.b2bpic.net/free-photo/abstract-luxury-plain-blur-grey-black-gradient-used-as-background-studio-wall-display-your-products_1258-71082.jpg",
        },
        {
          id: "3",
          brand: "ProBrand",
          name: "Utility Tool Kit",
          price: "$199.00",
          rating: 5,
          reviewCount: "256",
          imageSrc: "http://img.b2bpic.net/free-photo/cosmetic-white-podium-minimal-pedestal-empty-product-display-white-background-3d-rendering_56104-1533.jpg",
        },
        {
          id: "4",
          brand: "ProBrand",
          name: "Essential Daily Case",
          price: "$45.00",
          rating: 4,
          reviewCount: "64",
          imageSrc: "http://img.b2bpic.net/free-photo/gold-aesthetic-wallpaper-with-hand-holding-bottle_23-2149872229.jpg",
        },
        {
          id: "5",
          brand: "ProBrand",
          name: "Tech Accessory Pro",
          price: "$59.99",
          rating: 5,
          reviewCount: "180",
          imageSrc: "http://img.b2bpic.net/free-photo/product-display-white-cylinder-podium-pedestal-abstract-white-background-3d-rendering_56104-1483.jpg",
        },
        {
          id: "6",
          brand: "ProBrand",
          name: "Professional Setup",
          price: "$299.99",
          rating: 5,
          reviewCount: "342",
          imageSrc: "http://img.b2bpic.net/free-photo/view-cocktail-mix-glass-with-abstract-neo-futuristic-set_23-2150938369.jpg",
        },
      ]}
      title="Featured Collections"
      description="Curated selection of high-performance goods designed for your lifestyle."
    />
  </div>

  <div id="social" data-section="social">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "Partner A",
        "Partner B",
        "Partner C",
        "Partner D",
        "Partner E",
        "Partner F",
        "Partner G",
      ]}
      title="Trusted by Industry Leaders"
      description="Our network of partners ensures the highest quality across all categories."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSixteen
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Sarah J.",
          role: "Designer",
          company: "Creative Hub",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/head-shot-happy-beautiful-young-woman-posing-indoors-looking-camera-smiling_74855-10218.jpg?_wi=2",
        },
        {
          id: "2",
          name: "Michael T.",
          role: "CEO",
          company: "TechStream",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-gorgeous-slim-young-female-white-shirt-skirt-posing-against-copy-space-studio-wall-background-your-advertisement-having-confident-facial-expression-looking-camera_343059-2156.jpg",
        },
        {
          id: "3",
          name: "Emily D.",
          role: "Manager",
          company: "Logistics Pro",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-female-staff-airport-terminal_107420-85049.jpg",
        },
        {
          id: "4",
          name: "James L.",
          role: "Engineer",
          company: "Global Systems",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/thoughtful-woman-sitting-near-green-plant_23-2148075045.jpg",
        },
        {
          id: "5",
          name: "Amanda K.",
          role: "Consultant",
          company: "Strategy First",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-young-woman-with-long-brown-hair-black-t-shirt-white-jacket_613910-8245.jpg",
        },
      ]}
      kpiItems={[
        {
          value: "10k+",
          label: "Happy Clients",
        },
        {
          value: "99%",
          label: "Satisfaction Rate",
        },
        {
          value: "24h",
          label: "Avg Support Time",
        },
      ]}
      title="What Customers Say"
      description="Hear from the professionals who trust us with their business."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="split"
      useInvertedBackground={false}
      faqs={[
        {
          id: "q1",
          title: "What is your shipping time?",
          content: "Most orders are processed within 24 hours and shipped within 3-5 business days.",
        },
        {
          id: "q2",
          title: "Do you offer international shipping?",
          content: "Currently, we specialize in US-based fulfillment.",
        },
        {
          id: "q3",
          title: "What is your return policy?",
          content: "We offer a 30-day money-back guarantee on all unused products.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/office-desktop-with-laptop_23-2148166715.jpg"
      mediaAnimation="slide-up"
      title="Need Help?"
      description="Common questions about our services and shipping processes."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Let's Connect"
      title="Stay Updated"
      description="Join our newsletter to receive product updates and exclusive offers."
      imageSrc="http://img.b2bpic.net/free-photo/man-servant-cleaning-table-full-shot_23-2149482300.jpg"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseCard
      logoText="USA Buy Pro"
      columns={[
        {
          title: "Shop",
          items: [
            {
              label: "Products",
              href: "#products",
            },
            {
              label: "Support",
              href: "#",
            },
          ],
        },
        {
          title: "Company",
          items: [
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms",
              href: "#",
            },
          ],
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
