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

const Disclaimer = () => {
  return (
    <div style={textualStyle}>
      <h2 style={{ color: '#fff', marginBottom: '20px', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '15px' }}>
        Disclaimer & Terms of Use
      </h2>

      <p style={{ marginBottom: '20px' }}>
        This website is operated by <strong style={{ color: '#fff' }}>Arcatron Mobility Pvt Ltd</strong> (brand name:{' '}
        <strong style={{ color: '#fff' }}>MyFrido</strong>). By accessing and using this site, you agree to the terms
        outlined below. Please read them carefully before making a purchase.
      </p>

      <h4 style={{ color: '#f97316', marginTop: '25px', marginBottom: '10px' }}>1. Product Information</h4>
      <p style={{ marginBottom: '15px' }}>
        We strive to display accurate product descriptions, images, specifications, and pricing on MyFrido.
        However, minor variations in colour, texture, or packaging may occur. Product availability and prices
        are subject to change without prior notice. We reserve the right to correct any errors or inaccuracies
        at any time.
      </p>

      <h4 style={{ color: '#f97316', marginTop: '25px', marginBottom: '10px' }}>2. Wellness & Medical Disclaimer</h4>
      <p style={{ marginBottom: '15px' }}>
        MyFrido ergonomic products — including cushions, pillows, insoles, chairs, and posture supports — are
        designed for comfort and everyday wellness. They are <strong style={{ color: '#fff' }}>not medical devices</strong> and
        are not intended to diagnose, treat, cure, or prevent any disease or medical condition. Always consult
        a qualified healthcare professional for persistent pain or health concerns.
      </p>

      <h4 style={{ color: '#f97316', marginTop: '25px', marginBottom: '10px' }}>3. Payments</h4>
      <p style={{ marginBottom: '15px' }}>
        All payments on MyFrido are processed securely through Razorpay. We do not store your full card or
        banking details on our servers. By completing a transaction, you agree to Razorpay&apos;s terms of service
        in addition to ours.
      </p>

      <h4 style={{ color: '#f97316', marginTop: '25px', marginBottom: '10px' }}>4. Limitation of Liability</h4>
      <p style={{ marginBottom: '15px' }}>
        MyFrido and Arcatron Mobility Pvt Ltd shall not be liable for any indirect, incidental, or consequential
        damages arising from the use of our products or website. Our total liability for any claim shall not
        exceed the amount you paid for the product in question.
      </p>

      <h4 style={{ color: '#f97316', marginTop: '25px', marginBottom: '10px' }}>5. External Links</h4>
      <p style={{ marginBottom: '15px' }}>
        This site may contain links to third-party websites or social media profiles (Instagram, LinkedIn, YouTube, etc.).
        MyFrido is not responsible for the content, privacy practices, or policies of any external sites.
      </p>

      <h4 style={{ color: '#f97316', marginTop: '25px', marginBottom: '10px' }}>6. Intellectual Property</h4>
      <p style={{ marginBottom: '15px' }}>
        All content on this website — including the MyFrido brand name, logos, product images, and text — is the
        property of Arcatron Mobility Pvt Ltd and is protected by applicable copyright and trademark laws.
        Unauthorised reproduction or distribution is prohibited.
      </p>

      <h4 style={{ color: '#f97316', marginTop: '25px', marginBottom: '10px' }}>7. Governing Law</h4>
      <p style={{ marginBottom: '15px' }}>
        These terms are governed by the laws of India. Any disputes shall be subject to the exclusive jurisdiction
        of the courts in Pune, Maharashtra.
      </p>

      <h4 style={{ color: '#f97316', marginTop: '25px', marginBottom: '10px' }}>8. Contact</h4>
      <p style={{ marginBottom: '8px' }}>
        For questions about this disclaimer or our policies, reach us at{' '}
        <a href="mailto:help@myfrido.com" style={{ color: '#f97316' }}>help@myfrido.com</a> or call{' '}
        <strong style={{ color: '#fff' }}>+91 74984 76544</strong>.
      </p>

      <p style={{ marginTop: '30px', fontStyle: 'italic', fontSize: '0.9rem' }}>
        Last updated: June 2026. MyFrido — Freedom to do more.
      </p>
    </div>
  );
};

export default Disclaimer;
