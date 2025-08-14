"use client"

export default function WarrantyPolicyPage() {
  const content = `
    <h3>Warranty Terms for Smart Devices</h3>
    <p><strong>Apple devices (iPhone 16 & 15 series, MacBook, iPad, Apple Watch, AirPods Pro 2nd gen)</strong> are covered by Apple 1 Year International Warranty. Gadcheap will claim this at our responsibility; no hidden charge will be applied.</p>
    
    <h4>Important Guidelines:</h4>
    <ul>
      <li>Buyer must verify device <strong>Active/Inactive</strong> status and visible issues (scratches, defects, color variance, box/accessories) before leaving the outlet. Later complaints on these matters will not be accepted. Unboxing video is recommended when requested.</li>
      <li>Gadcheap is not liable for certain global software/hardware issues that only the manufacturer can fix.</li>
      <li>Gadcheap will not accept liability for display/hardware/battery/overheating issues that arise after an Operating System update.</li>
      <li>Please check whether the phone is <strong>blacklisted</strong> before purchase.</li>
      <li><strong>USA sales region</strong> phones have a higher chance of becoming blacklisted. Purchase from USA-region devices is optional and at the buyer's own risk; Gadcheap will not be responsible for later blacklisting.</li>
    </ul>
    
    <h4>Device Warranty Coverage:</h4>
    <ul>
      <li><strong>10-day warranty</strong> applies on visible issues (excluding display-touch and software issues) for Smartphones / Tablets / TVs (except certain Amazon tablets).</li>
      <li>Additionally, a <strong>1-year free service warranty</strong> (parts/hardware excluded) applies for Smartphone/Tablet/TV: servicing (not parts replacement) will be free. If parts need replacing, the buyer must pay for the part(s). Gadcheap will cover the installation charge.</li>
      <li><strong>Due to pandemics or exceptional complications</strong>, warranty claims may take 3 to 45 working days to process.</li>
    </ul>
    
    <h4>Accessory Warranty Terms:</h4>
    <ul>
      <li>Official-warranty accessories (smartwatch, AirPods, power adapters, cables, Bluetooth speakers, etc.) require keeping the original box and warranty sticker to claim warranty. Accessory claims can take 3 to 45 working days.</li>
      <li>Non-warranty products have a <strong>3-day warranty</strong> (excluding display/touch, liquid damage, physical damage, electrical short, or box damage).</li>
      <li>For Samsung Watch/Buds and non-Apple accessories (Watch, AirPods, Pencil, Mouse, Keyboard that are not under Apple 1-year), a <strong>10-day repair warranty</strong> applies (same exclusions). Claims may take 3 to 45 working days.</li>
    </ul>
    
    <h4>General Notes:</h4>
    <ul>
      <li>Sold products are refundable. If no visible issue is found or customer changes mind, an exchange can be done under Gadcheap's exchange policy with a price deduction from minimum 10% up to 25% depending on condition.</li>
      <li>Warranty replacement is available only if a product cannot be repaired. Replacement is limited to a single instance and requires the product to be returned in pristine condition.</li>
      <li>If a courier-delivered product has issues, report to customer support within 24 hours of receipt: <strong>+8609613048048 (Call)</strong> | <strong>+8801711728428 (WhatsApp)</strong>.</li>
      <li>For courier purchases, Unboxing video must start from Gadcheap's official box/sticker and include connection/initial testing so it can serve as proof later.</li>
    </ul>
    
    <p class="font-semibold">To claim warranty, present invoice/bill and box with warranty sticker in-person at our Customer Care.</p>
  `

  return (
    <div className="bg-white rounded-lg shadow-sm p-8 border border-gray-200">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-[linear-gradient(327deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)] text-white p-8 w-full rounded-xl">
          <h1 className="text-4xl font-bold mb-2">
            <span className="text-2xl">🛡️</span> Warranty Policy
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
