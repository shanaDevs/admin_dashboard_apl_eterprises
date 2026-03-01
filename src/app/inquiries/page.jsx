import Breadcrumb from "@/components/Breadcrumb";
import InquiryToQuote from "@/components/InquiryToQuote";
import MasterLayout from "@/masterLayout/MasterLayout";

export const metadata = { title: "Inquiries - APL Trading" };

const Page = () => {
  return (
    <MasterLayout>
      <Breadcrumb title="Inquiries & Quoting" />
      <InquiryToQuote />
    </MasterLayout>
  );
};

export default Page;
