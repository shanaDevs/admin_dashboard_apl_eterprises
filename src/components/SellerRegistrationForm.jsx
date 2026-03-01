"use client";
import React, { useState } from "react";

const SellerRegistrationForm = () => {
  const [currentStep, setCurrentStep] = useState(1);

  const nextStep = () => {
    if (currentStep < 6) setCurrentStep(currentStep + 1);
  };
  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const steps = [
    "Company Information",
    "Licensing & Legal",
    "Capabilities",
    "Catalog Setup",
    "Banking Details",
    "Final Review",
  ];

  return (
    <div className="col-12">
      <div className="card">
        <div className="card-body">
          <h6 className="mb-4 text-xl">B2B Supplier Onboarding Wizard</h6>
          <p className="text-neutral-500">
            Complete the massive 6-step vendor verification workflow.
          </p>
          <div className="form-wizard">
            <form action="#" method="post">
              <div className="form-wizard-header overflow-x-auto scroll-sm pb-8 my-32">
                <ul className="list-unstyled form-wizard-list d-flex justify-content-between w-100">
                  {steps.map((label, idx) => {
                    const stepNum = idx + 1;
                    const isActive = currentStep === stepNum;
                    const isActivated = currentStep > stepNum;
                    return (
                      <li
                        key={stepNum}
                        className={`form-wizard-list__item ${isActivated ? "activated" : ""} ${isActive ? "active" : ""}`}
                      >
                        <div className="form-wizard-list__line">
                          <span className="count">{stepNum}</span>
                        </div>
                        <span className="text text-xs fw-semibold">
                          {label}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <fieldset
                className={`wizard-fieldset ${currentStep === 1 ? "show" : ""} `}
              >
                <h6 className="text-md text-neutral-500 mb-16">
                  Company Information
                </h6>
                <div className="row gy-3">
                  <div className="col-sm-6">
                    <label className="form-label">Legal Company Name*</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter Company Name"
                    />
                  </div>
                  <div className="col-sm-6">
                    <label className="form-label">Year Established*</label>
                    <input
                      type="number"
                      className="form-control"
                      placeholder="YYYY"
                    />
                  </div>
                  <div className="col-12">
                    <label className="form-label">Registered Address*</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Full Address"
                    />
                  </div>
                  <div className="form-group text-end mt-4">
                    <button
                      onClick={nextStep}
                      type="button"
                      className="btn btn-primary-600 px-32"
                    >
                      Next
                    </button>
                  </div>
                </div>
              </fieldset>

              <fieldset
                className={`wizard-fieldset ${currentStep === 2 ? "show" : ""} `}
              >
                <h6 className="text-md text-neutral-500 mb-16">
                  Licensing & Legal
                </h6>
                <div className="row gy-3">
                  <div className="col-sm-6">
                    <label className="form-label">
                      Business Registration Number*
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Reg Number"
                    />
                  </div>
                  <div className="col-sm-6">
                    <label className="form-label">Tax ID / VAT*</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Tax Identification"
                    />
                  </div>
                  <div className="col-12">
                    <label className="form-label">Upload Trade License*</label>
                    <input type="file" className="form-control" />
                  </div>
                  <div className="form-group d-flex justify-content-end gap-8 mt-4">
                    <button
                      onClick={prevStep}
                      type="button"
                      className="btn btn-neutral-500 border-neutral-100 px-32"
                    >
                      Back
                    </button>
                    <button
                      onClick={nextStep}
                      type="button"
                      className="btn btn-primary-600 px-32"
                    >
                      Next
                    </button>
                  </div>
                </div>
              </fieldset>

              <fieldset
                className={`wizard-fieldset ${currentStep === 3 ? "show" : ""} `}
              >
                <h6 className="text-md text-neutral-500 mb-16">
                  Manufacturing Capabilities
                </h6>
                <div className="row gy-3">
                  <div className="col-sm-6">
                    <label className="form-label">
                      Annual Production Capacity*
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="e.g., 5.5 Million Tons"
                    />
                  </div>
                  <div className="col-sm-6">
                    <label className="form-label">Certifications*</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="ISO 9001, CE, etc."
                    />
                  </div>
                  <div className="col-12">
                    <label className="form-label">Factory Size (SqM)</label>
                    <input
                      type="number"
                      className="form-control"
                      placeholder="Square Meters"
                    />
                  </div>
                  <div className="form-group d-flex justify-content-end gap-8 mt-4">
                    <button
                      onClick={prevStep}
                      type="button"
                      className="btn btn-neutral-500 border-neutral-100 px-32"
                    >
                      Back
                    </button>
                    <button
                      onClick={nextStep}
                      type="button"
                      className="btn btn-primary-600 px-32"
                    >
                      Next
                    </button>
                  </div>
                </div>
              </fieldset>

              <fieldset
                className={`wizard-fieldset ${currentStep === 4 ? "show" : ""} `}
              >
                <h6 className="text-md text-neutral-500 mb-16">
                  Catalog Setup
                </h6>
                <div className="row gy-3">
                  <div className="col-sm-12">
                    <label className="form-label">
                      Primary Product Category*
                    </label>
                    <select className="form-control form-select">
                      <option>Construction Material</option>
                      <option>Steel & Metals</option>
                      <option>Automotive Parts</option>
                      <option>Industrial Fibers</option>
                    </select>
                  </div>
                  <div className="col-sm-12">
                    <label className="form-label">Bulk SKU File (.csv)</label>
                    <input type="file" className="form-control" />
                  </div>
                  <div className="form-group d-flex justify-content-end gap-8 mt-4">
                    <button
                      onClick={prevStep}
                      type="button"
                      className="btn btn-neutral-500 border-neutral-100 px-32"
                    >
                      Back
                    </button>
                    <button
                      onClick={nextStep}
                      type="button"
                      className="btn btn-primary-600 px-32"
                    >
                      Next
                    </button>
                  </div>
                </div>
              </fieldset>

              <fieldset
                className={`wizard-fieldset ${currentStep === 5 ? "show" : ""} `}
              >
                <h6 className="text-md text-neutral-500 mb-16">
                  Banking Details
                </h6>
                <div className="row gy-3">
                  <div className="col-sm-6">
                    <label className="form-label">Account Name*</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Corporate Name"
                    />
                  </div>
                  <div className="col-sm-6">
                    <label className="form-label">SWIFT Code*</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="SWIFT/BIC"
                    />
                  </div>
                  <div className="col-12">
                    <label className="form-label">IBAN / Account Number*</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Account No."
                    />
                  </div>
                  <div className="form-group d-flex justify-content-end gap-8 mt-4">
                    <button
                      onClick={prevStep}
                      type="button"
                      className="btn btn-neutral-500 border-neutral-100 px-32"
                    >
                      Back
                    </button>
                    <button
                      onClick={nextStep}
                      type="button"
                      className="btn btn-primary-600 px-32"
                    >
                      Next
                    </button>
                  </div>
                </div>
              </fieldset>

              <fieldset
                className={`wizard-fieldset ${currentStep === 6 ? "show" : ""} `}
              >
                <div className="text-center mb-40 mt-32">
                  <i
                    className="ph-fill ph-check-circle text-success-600 mb-16"
                    style={{ fontSize: "64px" }}
                  ></i>
                  <h6 className="text-xl text-neutral-800 fw-bold">
                    Final Review
                  </h6>
                  <p className="text-neutral-500 text-md mb-0 mt-8">
                    By submitting, you agree to the APL Trading Supplier
                    Verification Process. Please allow 48 hours for audit team
                    review.
                  </p>
                </div>
                <div className="form-group d-flex justify-content-center gap-8">
                  <button
                    onClick={prevStep}
                    type="button"
                    className="btn btn-neutral-500 border-neutral-100 px-32"
                  >
                    Back to Edit
                  </button>
                  <button
                    type="button"
                    className="btn btn-success-600 px-32 text-white"
                  >
                    Submit Application
                  </button>
                </div>
              </fieldset>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SellerRegistrationForm;
