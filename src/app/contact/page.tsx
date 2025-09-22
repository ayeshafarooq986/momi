import React from 'react';

const ContactPage = () => {
  return (
    <div className="text-center">
      <h1 className="text-3xl font-bold mb-4">Contact BusinessSite</h1>
      <p>Email: support@businesssite.com</p>
      <p>Phone: +92 311 1122334</p>
      <p className="mb-6">Get in touch with us for business inquiries and partnerships.</p>

      {/* Contact Image */}
      <img
        src="/contact.jpeg"
        alt="Contact BusinessSite"
        className="mx-auto rounded-lg shadow-md w-64 h-44 object-cover"
      />
    </div>
  );
};

export default ContactPage;
