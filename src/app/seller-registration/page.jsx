import Breadcrumb from "@/components/Breadcrumb";
import SellerRegistrationForm from "@/components/SellerRegistrationForm";
import MasterLayout from "@/masterLayout/MasterLayout";

export const metadata = {
  title: "Seller Registration - APL Trading",
  description: "B2B Supplier Onboarding Workflow",
};

const Page = () => {
  return (
    <>
      <MasterLayout>
        <Breadcrumb title="Supplier Registration" />
        <SellerRegistrationForm />
      </MasterLayout>
    </>
  );
};

export default Page;
