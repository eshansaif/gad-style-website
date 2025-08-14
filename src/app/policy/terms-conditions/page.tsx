"use client"

export default function TermsConditionsPage() {
  const content = `
    <h3>Welcome to Gadcheap</h3>
    <p>By accessing or using our website, products, or services, you agree to comply with and be bound by these Terms and Conditions. Please read them carefully.</p>
    
    <h4>1. Acceptance of Terms</h4>
    <p>By using our website and services, you acknowledge that you have read, understood, and agree to these Terms. If you do not agree, please do not use our services.</p>
    
    <h4>2. Eligibility</h4>
    <p>You must be at least 18 years old to use our services. If you are under 18, you may use our services only with the involvement of a parent or guardian.</p>
    
    <h4>3. Products and Services</h4>
    <p>Gadcheap reserves the right to modify, discontinue, or change any product or service without prior notice.</p>
    
    <h4>4. Pricing and Payment</h4>
    <p>All prices are listed in local currency and are subject to change without notice. Payment must be completed before any product is shipped.</p>
    
    <h4>5. Returns and Refunds</h4>
    <p>Please review our Return Policy for details on returns, exchanges, and refunds.</p>
    
    <h4>6. Warranty</h4>
    <p>Warranty coverage varies by product. Please refer to our Warranty Terms page for specific details.</p>
    
    <h4>7. Limitation of Liability</h4>
    <p>Gadcheap is not liable for any indirect, incidental, or consequential damages arising from the use of our products or services.</p>
    
    <h4>8. Governing Law</h4>
    <p>These Terms are governed by and construed in accordance with the laws of Bangladesh, without regard to its conflict of law principles.</p>
    
    <h4>9. Changes to Terms</h4>
    <p>We may update these Terms from time to time. Continued use of our services constitutes acceptance of the updated Terms.</p>
    
    <h4>10. Contact Us</h4>
    <p>If you have any questions about these Terms, please contact us at <a href="mailto:support@gadcheap.com" class="text-blue-500">support@gadcheap.com</a>.</p>
  `

  return (
    <div className="bg-white rounded-lg shadow-sm p-8 border border-gray-200">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-[linear-gradient(327deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)] text-white p-8 w-full rounded-xl">
          <h1 className="text-4xl font-bold mb-2">
            <span className="text-2xl">📋</span> Terms & Conditions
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
