"use client"

export default function ReturnRefundPage() {
  const content = `
    <h3>Refund Policy</h3>
    
    <h4>Refund Procedure:</h4>
    <ol>
      <li>Advance payments for orders are not fully refundable. However, if we fail to deliver the product within the stipulated time or due to any problem on our end, the refund will be processed within 3 to 10 working days.</li>
      <li>Refunds will be issued via the same payment method used (SSL/MFS/Bank Transfer).</li>
    </ol>
    
    <h4>Refund Deadline:</h4>
    <ul>
      <li>Mobile Financial Services (MFS - bKash, Nagad, Rocket): 3 working days</li>
      <li>Bank Transfer: 5 working days</li>
      <li>SSL: 10 working days</li>
    </ul>
    
    <p><em>*Note: Refund periods apply to working days only, excluding weekends and public holidays.</em></p>
    
    <p>For products purchased directly from our outlets, refunds require returning the product after consulting our support team. Refund processing begins after product eligibility verification.</p>
    <p>For online pickup orders, the refund period starts from the order cancellation date.</p>
    <p>For courier returns, the refund process starts after we receive the returned product and verify eligibility.</p>
    
    <h3>Return Policy</h3>
    
    <h4>Return Eligibility:</h4>
    <ul>
      <li>Returns must be initiated within 72 hours of receiving the product.</li>
      <li>Products must be unused, in original condition, and packaging.</li>
      <li>Some products such as protectors, discounted, or campaign items may not be returnable.</li>
      <li>Products that cannot be repaired or serviced under warranty are eligible for return only.</li>
      <li>For online returns, a complete unboxing video (start to finish, uninterrupted) is required.</li>
    </ul>
    
    <h4>Return Process:</h4>
    <p>Contact our customer support with your order details and reason for return. Our team will assist you through the process.</p>
    <p class="font-semibold">Customer Support: +8609613048048 (Call), +8801711728428 (WhatsApp)</p>
    
    <h4>Return Shipping:</h4>
    <ul>
      <li>Customers pay return shipping unless due to our error (wrong product or defect), in which case Gad Cheap covers costs.</li>
      <li>Returns must be sent via Sundarban Courier outside Dhaka; within Dhaka, return to any Gad Cheap Care outlet.</li>
      <li>Provide a complete packaging video when shipping returns.</li>
    </ul>
    
    <h4>Policy Changes:</h4>
    <p>Gad Cheap reserves the right to change this Return Policy anytime without notice.</p>
  `

  return (
    <div className="bg-white rounded-lg shadow-sm p-8 border border-gray-200">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-[linear-gradient(327deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)] text-white p-8 w-full rounded-xl">
          <h1 className="text-4xl font-bold mb-2">
            <span className="text-2xl">↩️</span> Return & Refund Policy
          </h1>
          <p className="text-pink-100">Last modified: Dec 12 2020</p>
        </div>
      </div>
      <div
        className="prose prose-gray max-w-none"
        dangerouslySetInnerHTML={{ __html: content }}
        style={{
          lineHeight: "1.7",
          color: "#4a5568",
        }}
      />

      <style jsx>{`
        .prose h3 {
          font-size: 1.5rem;
          font-weight: 600;
          color: #2d3748;
          margin-bottom: 1rem;
          margin-top: 0;
        }
        
        .prose h4 {
          font-size: 1.25rem;
          font-weight: 600;
          color: #2d3748;
          margin-bottom: 0.75rem;
          margin-top: 1.5rem;
        }
        
        .prose p {
          margin-bottom: 1rem;
          line-height: 1.7;
        }
        
        .prose ul, .prose ol {
          margin: 1rem 0;
          padding-left: 1.5rem;
        }
        
        .prose li {
          margin-bottom: 0.5rem;
          line-height: 1.6;
        }
        
        .prose strong {
          font-weight: 600;
          color: #2d3748;
        }
        
        .prose em {
          font-style: italic;
          color: #718096;
        }
        
        .prose a {
          color: #3182ce;
          text-decoration: underline;
        }
        
        .prose a:hover {
          color: #2c5aa0;
        }
      `}</style>
    </div>
  )
}
