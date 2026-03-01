import { Icon } from "@iconify/react/dist/iconify.js";
import Link from "next/link";

const VerificationQueue = () => {
  return (
    <div className="card h-100 p-0 radius-12">
      <div className="card-header border-bottom bg-base py-16 px-24 d-flex justify-content-between">
        <h6 className="text-lg mb-0">Seller/Buyer Verification Queue</h6>
        <div className="d-flex gap-3">
          <select className="form-select form-select-sm">
            <option>All Types</option>
            <option>Buyers</option>
            <option>Sellers</option>
          </select>
          <select className="form-select form-select-sm">
            <option>Pending Audit</option>
            <option>Awaiting Docs</option>
            <option>Verified</option>
          </select>
        </div>
      </div>
      <div className="card-body p-24">
        <div className="table-responsive">
          <table className="table bordered-table sm-table mb-0">
            <thead>
              <tr>
                <th>ID</th>
                <th>Company Name</th>
                <th>Type</th>
                <th>Submission Date</th>
                <th>Missing Docs</th>
                <th>Stage</th>
                <th className="text-center">Action</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>#APL-V-102</td>
                <td>Global Steel Co.</td>
                <td>
                  <span className="badge bg-primary-100 text-primary-600">
                    Seller
                  </span>
                </td>
                <td>24 May 2024</td>
                <td>Tax ID</td>
                <td>
                  <span className="badge bg-warning-100 text-warning-600">
                    Awaiting Docs
                  </span>
                </td>
                <td className="text-center">
                  <button className="btn btn-sm btn-outline-primary">
                    Review
                  </button>
                </td>
              </tr>
              <tr>
                <td>#APL-B-409</td>
                <td>Lanka Builders Ltd</td>
                <td>
                  <span className="badge bg-info-100 text-info-600">Buyer</span>
                </td>
                <td>25 May 2024</td>
                <td>None</td>
                <td>
                  <span className="badge bg-danger-100 text-danger-600">
                    Pending Audit
                  </span>
                </td>
                <td className="text-center">
                  <button className="btn btn-sm btn-outline-primary">
                    Review
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default VerificationQueue;
