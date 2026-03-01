import Breadcrumb from "@/components/Breadcrumb";
import BuyerRegistrationForm from "@/components/BuyerRegistrationForm";
import MasterLayout from "@/masterLayout/MasterLayout";

export const metadata = {
  title: "Buyer Registration - APL Trading",
  description: "B2B Buyer Onboarding Workflow",
};

const Page = () => {
  return (
    <>
      <MasterLayout>
        <Breadcrumb title="Buyer Registration" />
        <BuyerRegistrationForm />
      </MasterLayout>
    </>
  );
};

export default Page;
