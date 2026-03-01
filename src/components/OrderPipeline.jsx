import { Icon } from "@iconify/react/dist/iconify.js";

const OrderPipeline = () => {
  const steps = [
    "PO Received",
    "Factory Confirmed",
    "Proforma Invoice",
    "Deposit Paid",
    "Production Started",
    "Quality Inspection",
    "Packing & Palletizing",
    "Customs Clearance (Export)",
    "Vessel Departed",
    "Customs Clearance (Import)",
    "Final Delivery",
    "Completed",
  ];

  const currentStepIndex = 5; // Quality Inspection

  return (
    <div className="card h-100 p-0 radius-12">
      <div className="card-header border-bottom bg-base py-16 px-24">
        <h6 className="text-lg mb-0">Order Tracker: #ORD-992384</h6>
        <p className="text-secondary-light mb-0">
          Buyer: Lanka Builders Ltd | Supplier: Global Steel Co.
        </p>
      </div>
      <div className="card-body p-40">
        <div className="row gy-4">
          <div className="col-12 col-md-4">
            <div className="bg-primary-50 p-24 rounded-16 border border-primary-200">
              <h6 className="mb-16">Container Logistics</h6>
              <p>
                <strong>Vessel:</strong> MSC Isabella
              </p>
              <p>
                <strong>ETD:</strong> 15 June 2024
              </p>
              <p>
                <strong>ETA:</strong> 05 July 2024
              </p>
              <p>
                <strong>Incoterm:</strong> CIF Colombo
              </p>
            </div>
          </div>
          <div className="col-12 col-md-8">
            <h6 className="mb-24">12-Step Pipeline Status</h6>
            <div className="d-flex flex-wrap gap-16">
              {steps.map((step, idx) => {
                let statusClass = "bg-neutral-200 text-neutral-500";
                let icon = "ph-circle";
                if (idx < currentStepIndex) {
                  statusClass = "bg-success-main text-white";
                  icon = "ph-check-circle";
                } else if (idx === currentStepIndex) {
                  statusClass = "bg-primary-main text-white border-primary";
                  icon = "ph-spinner gap-2 spinner-border spinner-border-sm";
                }

                return (
                  <div
                    key={idx}
                    className={`p-16 rounded-12 w-100 border flex-align gap-12 ${statusClass}`}
                  >
                    <i className={icon} style={{ fontSize: "20px" }}></i>
                    <span className="fw-semibold">
                      Step {idx + 1}: {step}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderPipeline;
