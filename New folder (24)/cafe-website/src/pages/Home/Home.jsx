import CallToAction from "../../components/home/CallToAction";
import CustomerReviews from "../../components/home/CustomerReviews";
import GalleryPreview from "../../components/home/GalleryPreview";
import Hero from "../../components/home/Hero";
import OffersBanner from "../../components/home/OffersBanner";
import PopularMenu from "../../components/home/PopularMenu";
import WhyChooseUs from "../../components/home/WhyChooseUs";
import About from "../About/About";

const Home = () => {
  return (
    <>
      <Hero />
      <About/>
       <PopularMenu/>
       <WhyChooseUs/>
       <OffersBanner/>
       <GalleryPreview/>
       <CustomerReviews/>
       <CallToAction/>
    </>
  );
};

export default Home;
