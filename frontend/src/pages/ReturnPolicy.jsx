import React from 'react';

const textualStyle = {
  maxWidth: '900px',
  margin: '0 auto',
  padding: '40px',
  background: '#18181b',
  borderRadius: '16px',
  border: '1px solid rgba(255, 255, 255, 0.05)',
  lineHeight: '1.8',
  color: '#a1a1aa'
};

const ReturnPolicy = () => {
  return (
    <div style={textualStyle}>
      <h2 style={{ color: '#fff', marginBottom: '20px', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '15px' }}>
        Return, Refund & Exchange Policy
      </h2>

      <p style={{ marginBottom: '20px' }}>
        At <strong style={{ color: '#fff' }}>MyFrido</strong>, we want you to love every ergonomic product you buy.
        If something isn&apos;t right, our 7-day easy returns and exchange policy is designed to be simple and hassle-free.
      </p>

      <h4 style={{ color: '#f97316', marginTop: '25px', marginBottom: '10px' }}>1. Return & Exchange Timeframe</h4>
      <p style={{ marginBottom: '15px' }}>
        You have a <strong style={{ color: '#fff' }}>7-day window from the date of delivery</strong> to initiate a return,
        refund, or exchange. Requests made after this period cannot be processed.
      </p>

      <h4 style={{ color: '#f97316', marginTop: '25px', marginBottom: '10px' }}>2. Eligibility Conditions</h4>
      <ul style={{ marginBottom: '15px', paddingLeft: '20px' }}>
        <li>Products must be unused and returned in their original condition and packaging.</li>
        <li>Items showing signs of wear, damage, or use cannot be accepted for return or exchange.</li>
        <li>Proof of purchase (order ID or invoice) is required for all return requests.</li>
        <li>One-time exchange is allowed per order. Once an item has been exchanged, it cannot be returned again.</li>
      </ul>

      <h4 style={{ color: '#f97316', marginTop: '25px', marginBottom: '10px' }}>3. How to Initiate a Return or Exchange</h4>
      <ol style={{ marginBottom: '15px', paddingLeft: '20px' }}>
        <li>Fill out the return request form on our website or contact customer support.</li>
        <li>Our team will call you to understand the issue and guide you through the next steps.</li>
        <li>Once approved, we arrange a reverse pickup from your doorstep (subject to pin code availability).</li>
      </ol>

      <h4 style={{ color: '#f97316', marginTop: '25px', marginBottom: '10px' }}>4. Refund Processing</h4>
      <p style={{ marginBottom: '15px' }}>
        Refunds are processed within <strong style={{ color: '#fff' }}>7–10 working days</strong> after your return
        is approved and the product is picked up. The amount will be credited to your original payment method.
        Processing times may vary depending on your bank or payment provider.
      </p>

      <h4 style={{ color: '#f97316', marginTop: '25px', marginBottom: '10px' }}>5. Order Cancellation</h4>
      <p style={{ marginBottom: '15px' }}>
        You may cancel an order before it has been shipped. Once dispatched, cancellation is not possible —
        you may instead request a return within the 7-day window after delivery.
      </p>

      <h4 style={{ color: '#f97316', marginTop: '25px', marginBottom: '10px' }}>6. Exclusions</h4>
      <ul style={{ marginBottom: '15px', paddingLeft: '20px' }}>
        <li>Return and exchange conditions do not apply to Frido Mobility products.</li>
        <li>Orders placed through third-party marketplaces (Amazon, CRED, etc.) must be returned via the original platform.</li>
        <li>Products returned beyond the 7-day period or in used/damaged condition will not be accepted.</li>
      </ul>

      <h4 style={{ color: '#f97316', marginTop: '25px', marginBottom: '10px' }}>7. Contact Us</h4>
      <p style={{ marginBottom: '8px' }}>
        <strong style={{ color: '#fff' }}>Customer Support:</strong>{' '}
        <a href="mailto:help@myfrido.com" style={{ color: '#f97316' }}>help@myfrido.com</a>
      </p>
      <p style={{ marginBottom: '8px' }}>
        <strong style={{ color: '#fff' }}>Phone / WhatsApp:</strong> +91 74984 76544 (Mon–Sat, 10am–7pm)
      </p>
      <p>
        <strong style={{ color: '#fff' }}>Registered Address:</strong> Arcatron Mobility Pvt Ltd, 403/B, 4th Floor,
        Amar Tech Park, Patil Nagar, Balewadi, Pune, Maharashtra 411045, India
      </p>
    </div>
  );
};

export default ReturnPolicy;
