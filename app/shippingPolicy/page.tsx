import ShippingPolicy from "@/components/ShippingPolicy"; 
import Navbar from "@/components/admin/Navbar";
import Footer from "@/components/Footer";
import ReviewsFloating from "@/components/ReviewsFloating";

export default function Page() {
  return (
    <>
      <Navbar />
      <ShippingPolicy />
      <Footer />
      <ReviewsFloating />
    </>
  );
}
