import MasterLayout from "@/masterLayout/MasterLayout";
import Link from "next/link";
import { Icon } from "@iconify/react/dist/iconify.js";

export const metadata = {
  title: "APL Trading Admin Dashboard",
  description: "B2B Central nervous system for APL Trading operations.",
};

const Page = () => {
  return (
    <MasterLayout>
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-24">
        <h6 className="fw-semibold mb-0">Dashboard Overview</h6>
      </div>

      <div className="row gy-4">
        <div className="col-12">
          <div className="card h-100 p-0 radius-12">
            <div className="card-body p-40 text-center">
              <div className="mb-24 flex-center">
                <div className="w-120-px h-120-px rounded-circle bg-primary-50 flex-center text-primary-600">
                  <Icon icon="solar:buildings-outline" className="text-6xl" />
                </div>
              </div>
              <h4 className="mb-16">Welcome to APL Admin</h4>
              <p className="text-secondary-light mb-32 max-w-600-px mx-auto">
                Manage your end-to-end B2B operations from buyer verification to
                final container delivery. Use the sidebar to track orders,
                convert marketplace inquiries to formal quotes, and vet
                suppliers.
              </p>

              <div className="d-flex flex-wrap justify-content-center gap-16">
                <Link
                  href="/verification-queue"
                  className="btn btn-primary-main rounded-pill flex-align gap-8"
                >
                  <Icon icon="solar:check-circle-outline" /> Queue
                </Link>
                <Link
                  href="/order-tracking"
                  className="btn btn-outline-primary rounded-pill flex-align gap-8"
                >
                  <Icon icon="solar:box-outline" /> Order Tracking
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MasterLayout>
  );
};

export default Page;
