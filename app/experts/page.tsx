// import AboutUs from "@/components/AboutUs";  // Function name 'About' hai
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Experts  from "@/components/TalkToExperts";
import ReviewsFloating from "@/components/ReviewsFloating";

export default function AboutPage() {
  return (
    <>
       <Navbar />
      <Experts/>
     <Footer /> 
     <ReviewsFloating />
    </>
  );
}