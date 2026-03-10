"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import HeroLogoBillboardSplit from "@/components/sections/hero/HeroLogoBillboardSplit";
import MediaAbout from "@/components/sections/about/MediaAbout";
import FeatureCardSeven from "@/components/sections/feature/FeatureCardSeven";
import ProductCardFour from "@/components/sections/product/ProductCardFour";
import PricingCardFive from "@/components/sections/pricing/PricingCardFive";
import TestimonialCardTwelve from "@/components/sections/testimonial/TestimonialCardTwelve";
import ContactSplitForm from "@/components/sections/contact/ContactSplitForm";
import FooterCard from "@/components/sections/footer/FooterCard";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="elastic-effect"
      defaultTextAnimation="background-highlight"
      borderRadius="soft"
      contentWidth="mediumSmall"
      sizing="mediumLargeSizeMediumTitles"
      background="none"
      cardStyle="soft-shadow"
      primaryButtonStyle="double-inset"
      secondaryButtonStyle="solid"
      headingFontWeight="normal"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          brandName="Luxe Haven"
          navItems={[
            { name: "Rooms", id: "rooms" },
            { name: "Amenities", id: "amenities" },
            { name: "Gallery", id: "gallery" },
            { name: "Contact", id: "contact" }
          ]}
          button={{ text: "Book Now", href: "#contact" }}
          animateOnLoad={true}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroLogoBillboardSplit
          logoText="LUXE HAVEN"
          description="Experience unparalleled luxury and comfort in the heart of the city. Discover our award-winning hotel with premium amenities, exquisite dining, and world-class service."
          buttons={[
            { text: "Book Your Stay", href: "#contact" },
            { text: "Explore Rooms", href: "#rooms" }
          ]}
          layoutOrder="default"
          imageSrc="http://img.b2bpic.net/free-photo/unfocused-background-modern-lobby_1203-1079.jpg"
          imageAlt="Luxe Haven Hotel Lobby"
          frameStyle="browser"
          mediaAnimation="slide-up"
          buttonAnimation="slide-up"
          background={{ variant: "radial-gradient" }}
        />
      </div>

      <div id="about" data-section="about">
        <MediaAbout
          title="Welcome to Luxury & Comfort"
          description="Established in 1995, Luxe Haven has been the premier destination for discerning travelers seeking uncompromising quality and personalized service. Our 250-room hotel combines contemporary elegance with timeless hospitality, featuring a full-service spa, Michelin-starred restaurant, and stunning city views."
          tag="Our Story"
          imageSrc="http://img.b2bpic.net/free-photo/aerial-shot-big-city-orange-blue-cloudy-sky-sunset_181624-11183.jpg"
          imageAlt="Luxe Haven Hotel Exterior"
          buttons={[
            { text: "Learn More", href: "#amenities" }
          ]}
          useInvertedBackground={true}
        />
      </div>

      <div id="amenities" data-section="amenities">
        <FeatureCardSeven
          title="World-Class Amenities"
          description="Indulge in our comprehensive range of premium facilities designed to enhance your stay and rejuvenate your spirit."
          tag="Facilities"
          features={[
            {
              id: 1,
              title: "Full-Service Spa",              description: "Relax with signature treatments in our 5,000 sq ft spa featuring massage therapy, facials, body treatments, and wellness consultations.",              imageSrc: "http://img.b2bpic.net/free-photo/slim-woman-spa-resort_657883-203.jpg",              imageAlt: "Spa Treatment Area"
            },
            {
              id: 2,
              title: "Fine Dining Restaurant",              description: "Experience culinary excellence at our Michelin-starred restaurant, showcasing international cuisine and an extensive wine collection.",              imageSrc: "http://img.b2bpic.net/free-photo/bearded-man-cafe_171337-18077.jpg",              imageAlt: "Fine Dining Restaurant"
            },
            {
              id: 3,
              title: "State-of-the-Art Fitness Center",              description: "Stay active with modern equipment, personal training services, yoga classes, and a heated indoor swimming pool.",              imageSrc: "http://img.b2bpic.net/free-photo/trainer-helping-woman-while-practicing-pilates_107420-85003.jpg",              imageAlt: "Fitness Center"
            }
          ]}
          textboxLayout="default"
          animationType="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="rooms" data-section="rooms">
        <ProductCardFour
          title="Elegant Room Collection"
          description="Choose from our curated selection of luxuriously appointed rooms and suites, each designed for ultimate comfort and style."
          tag="Accommodations"
          products={[
            {
              id: "standard-room",              name: "Standard Room",              price: "$189",              variant: "Queen Bed • City View • Free WiFi",              imageSrc: "http://img.b2bpic.net/free-photo/view-contemporary-photorealistic-lamp_23-2151038918.jpg",              imageAlt: "Standard Room"
            },
            {
              id: "deluxe-room",              name: "Deluxe Room",              price: "$289",              variant: "King Bed • Marble Bath • Rooftop View",              imageSrc: "http://img.b2bpic.net/free-photo/beautiful-luxury-comfortable-white-pillow-blanket-decoration-interior-bedroom_74190-12644.jpg",              imageAlt: "Deluxe Room"
            },
            {
              id: "suite",              name: "Luxury Suite",              price: "$549",              variant: "Separate Living Area • Panoramic View • Butler Service",              imageSrc: "http://img.b2bpic.net/free-photo/close-up-laptop-bed-with-man-bathrobe-background_1163-10.jpg",              imageAlt: "Luxury Suite"
            }
          ]}
          gridVariant="three-columns-all-equal-width"
          animationType="blur-reveal"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="pricing" data-section="pricing">
        <PricingCardFive
          title="Flexible Pricing Plans"
          description="Select the perfect package for your stay with our transparent and competitive rates."
          tag="Special Offers"
          plans={[
            {
              id: "weekend-escape",              tag: "Weekend Escape",              price: "$449",              period: "/night",              description: "Perfect for short getaways with mid-range luxury accommodations.",              button: { text: "Book Now", href: "#contact" },
              featuresTitle: "Includes:",              features: [
                "Deluxe or Standard Room",                "Complimentary breakfast",                "Spa discount (20% off)",                "Late checkout (2 PM)"
              ]
            },
            {
              id: "extended-stay",              tag: "Extended Stay",              price: "$399",              period: "/night",              description: "Best value for stays of 7+ nights with premium amenities.",              button: { text: "Reserve", href: "#contact" },
              featuresTitle: "Includes:",              features: [
                "Any room category",                "Daily breakfast & dinner",                "Complimentary spa treatments",                "Room upgrades available",                "Personalized concierge service"
              ]
            }
          ]}
          animationType="opacity"
          textboxLayout="split"
          useInvertedBackground={true}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardTwelve
          testimonials={[
            {
              id: "1",              name: "Sarah Mitchell",              imageSrc: "http://img.b2bpic.net/free-photo/young-happy-women-student-property-business-background-beautiful-young-business-woman_1391-64.jpg",              imageAlt: "Sarah Mitchell"
            },
            {
              id: "2",              name: "James Thompson",              imageSrc: "http://img.b2bpic.net/free-photo/young-stylish-handsome-man-suit-street_158538-10200.jpg",              imageAlt: "James Thompson"
            },
            {
              id: "3",              name: "Emily Rodriguez",              imageSrc: "http://img.b2bpic.net/free-photo/portrait-pretty-smiling-woman-posing-white-background_231208-1813.jpg",              imageAlt: "Emily Rodriguez"
            },
            {
              id: "4",              name: "David Kim",              imageSrc: "http://img.b2bpic.net/free-photo/close-up-businessman-with-hands-crossed-smiling_158595-3406.jpg",              imageAlt: "David Kim"
            }
          ]}
          cardTitle="Trusted by over 50,000 satisfied guests worldwide"
          cardTag="See what they say about us"
          cardAnimation="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplitForm
          title="Book Your Perfect Stay"
          description="Reserve your room today and experience the ultimate in luxury hospitality. Our dedicated team is ready to create an unforgettable experience tailored to your preferences."
          inputs={[
            { name: "name", type: "text", placeholder: "Full Name", required: true },
            { name: "email", type: "email", placeholder: "Email Address", required: true },
            { name: "checkin", type: "date", placeholder: "Check-in Date", required: true },
            { name: "checkout", type: "date", placeholder: "Check-out Date", required: true }
          ]}
          textarea={{
            name: "message",            placeholder: "Special requests or notes...",            rows: 4,
            required: false
          }}
          imageSrc="http://img.b2bpic.net/free-photo/receptionist-providing-luxury-service_482257-78605.jpg"
          imageAlt="Hotel Concierge Service"
          mediaAnimation="slide-up"
          mediaPosition="right"
          useInvertedBackground={false}
          buttonText="Complete Booking"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterCard
          logoText="Luxe Haven"
          copyrightText="© 2025 Luxe Haven Hotel. All rights reserved."
        />
      </div>
    </ThemeProvider>
  );
}