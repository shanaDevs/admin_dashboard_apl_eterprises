import { Icon } from "@iconify/react/dist/iconify.js";

const InquiryToQuote = () => {
  return (
    <div className="card h-100 p-0 radius-12">
      <div className="card-header border-bottom bg-base py-16 px-24">
        <h6 className="text-lg mb-0">Inquiry-to-Quote Conversion Matrix</h6>
        <p className="text-secondary-light mb-0">
          Convert raw buyer inquiries from the storefront into formal Proforma
          Quotes.
        </p>
      </div>
      <div className="card-body p-24">
        <div className="table-responsive">
          <table className="table bordered-table sm-table mb-0">
            <thead>
              <tr>
                <th>Inquiry Ref</th>
                <th>Requested Item</th>
                <th>Requested Qty</th>
                <th>Target Price</th>
                <th>Sourcing Status</th>
                <th className="text-center">Action</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>#INQ-001</td>
                <td>Commercial Solar Panels (500W)</td>
                <td>5,000 Panels</td>
                <td>$115 / Unit</td>
                <td>
                  <span className="badge bg-warning-100 text-warning-600">
                    Negotiating w/ Supplier
                  </span>
                </td>
                <td className="text-center">
                  <button className="btn btn-sm btn-primary">
                    Draft Quote
                  </button>
                </td>
              </tr>
              <tr>
                <td>#INQ-002</td>
                <td>High-Tensile Industrial Steel Coils</td>
                <td>120 Metric Tons</td>
                <td>$820 / Ton</td>
                <td>
                  <span className="badge bg-success-100 text-success-600">
                    Supplier Confirmed
                  </span>
                </td>
                <td className="text-center">
                  <button className="btn btn-sm btn-success">
                    Generate Formal Quote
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

export default InquiryToQuote;
