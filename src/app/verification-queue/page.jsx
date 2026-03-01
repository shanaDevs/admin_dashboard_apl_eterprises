import Breadcrumb from "@/components/Breadcrumb";
import VerificationQueue from "@/components/VerificationQueue";
import MasterLayout from "@/masterLayout/MasterLayout";

export const metadata = { title: "Verification Queue - APL Trading" };

const Page = () => {
  return (
    <MasterLayout>
      <Breadcrumb title="Verification Queue" />
      <VerificationQueue />
    </MasterLayout>
  );
};

export default Page;
