import Breadcrumb from "@/components/Breadcrumb";
import OrderPipeline from "@/components/OrderPipeline";
import MasterLayout from "@/masterLayout/MasterLayout";

export const metadata = { title: "Order Pipeline - APL Trading" };

const Page = () => {
  return (
    <MasterLayout>
      <Breadcrumb title="12-Step Order Pipeline" />
      <OrderPipeline />
    </MasterLayout>
  );
};

export default Page;
