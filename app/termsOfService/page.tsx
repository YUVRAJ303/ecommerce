import TermsOfService from "@/components/TermsOfService"; 
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ReviewsFloating from "@/components/ReviewsFloating";

export default function Page() {
  return (
    <>
      <Navbar />
      <TermsOfService />
      <Footer />
      <ReviewsFloating />
    </>
  );
}
