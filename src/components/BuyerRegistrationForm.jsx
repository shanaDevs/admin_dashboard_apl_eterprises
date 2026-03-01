"use client";
import React, { useState } from "react";

const BuyerRegistrationForm = () => {
  const [currentStep, setCurrentStep] = useState(1);

  const nextStep = () => {
    if (currentStep < 6) setCurrentStep(currentStep + 1);
  };
  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const steps = [
    "Buyer Info",
    "Import Regs",
    "Interests",
    "Logistics",
    "Trade Credit",
    "Submission",
  ];

  return (
    <div className="col-12">
      <div className="card">
        <div className="card-body">
          <h6 className="mb-4 text-xl">B2B Buyer Registration Wizard</h6>
          <p className="text-neutral-500">
            Complete the massive 6-step buyer verification workflow.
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
                  Procurement Company Profile
                </h6>
                <div className="row gy-3">
                  <div className="col-sm-6">
                    <label className="form-label">Legal Entity Name*</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter Company Name"
                    />
                  </div>
                  <div className="col-sm-6">
                    <label className="form-label">Business Type*</label>
                    <select className="form-control form-select">
                      <option>Distributor / Wholesaler</option>
                      <option>Manufacturer</option>
                      <option>Retailer</option>
                    </select>
                  </div>
                  <div className="col-12">
                    <label className="form-label">Headquarters Address*</label>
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
                  Import Requirements
                </h6>
                <div className="row gy-3">
                  <div className="col-sm-6">
                    <label className="form-label">Import License Number*</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="License No."
                    />
                  </div>
                  <div className="col-sm-6">
                    <label className="form-label">Customs Broker ID*</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Broker ID (Optional)"
                    />
                  </div>
                  <div className="col-12">
                    <label className="form-label">
                      Primary Destination Port*
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="e.g., Port of Colombo"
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
                className={`wizard-fieldset ${currentStep === 3 ? "show" : ""} `}
              >
                <h6 className="text-md text-neutral-500 mb-16">
                  Preferred Product Categories
                </h6>
                <div className="row gy-3">
                  <div className="col-sm-6">
                    <label className="form-label">Industry Interest 1*</label>
                    <select className="form-control form-select">
                      <option>Automotive Electronics</option>
                      <option>Construction Metals</option>
                      <option>Textiles & Fibers</option>
                    </select>
                  </div>
                  <div className="col-sm-6">
                    <label className="form-label">
                      Est. Monthly Purchase Volume ($)*
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="e.g., $100,000"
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
                  Logistics & Shipping
                </h6>
                <div className="row gy-3">
                  <div className="col-sm-6">
                    <label className="form-label">Preferred Incoterms*</label>
                    <select className="form-control form-select">
                      <option>FOB (Free On Board)</option>
                      <option>CIF (Cost, Insurance & Freight)</option>
                      <option>EXW (Ex Works)</option>
                    </select>
                  </div>
                  <div className="col-sm-6">
                    <label className="form-label">
                      Preferred Inland Transport*
                    </label>
                    <select className="form-control form-select">
                      <option>Truck Routing (LTL/FTL)</option>
                      <option>Rail Freight</option>
                      <option>Buyer Arranged</option>
                    </select>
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
                  Trade Credit Application
                </h6>
                <div className="row gy-3">
                  <div className="col-sm-6">
                    <label className="form-label">
                      Requested Credit Limit ($)*
                    </label>
                    <input
                      type="number"
                      className="form-control"
                      placeholder="e.g., 50000"
                    />
                  </div>
                  <div className="col-sm-6">
                    <label className="form-label">
                      Payment Term Preference*
                    </label>
                    <select className="form-control form-select">
                      <option>Net 30</option>
                      <option>Net 60</option>
                      <option>Letter of Credit (L/C)</option>
                    </select>
                  </div>
                  <div className="col-12">
                    <label className="form-label">
                      Upload Letter of Guarantee / Bank Ref
                    </label>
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
                className={`wizard-fieldset ${currentStep === 6 ? "show" : ""} `}
              >
                <div className="text-center mb-40 mt-32">
                  <i
                    className="ph-fill ph-check-circle text-success-600 mb-16"
                    style={{ fontSize: "64px" }}
                  ></i>
                  <h6 className="text-xl text-neutral-800 fw-bold">
                    Submission Complete
                  </h6>
                  <p className="text-neutral-500 text-md mb-0 mt-8">
                    Your Trade Credit application and Buyer registration forms
                    have been prepared. Click submit to push to APL Trading
                    agents for review.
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
                    Submit Buyer Profile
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

export default BuyerRegistrationForm;
