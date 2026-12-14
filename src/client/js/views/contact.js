"use strict";

import React from "react";

const Contact = () => {
  let submitted;

  function onSubmit() {
    submitted = true;
  }

  function onLoad() {
    if (submitted) {
    }
  }

  return (
    <section className="contact-container" id="contact">
      <div className="contact-form-wrapper">
        <p className="contact-description">
          If interested, please get in touch by using the form below or by
          e&#8209;mailing&nbsp;
          <a href="mailto:megan.klusey@hotmail.co.uk">
            megan.klusey@hotmail.co.uk
          </a>
        </p>
        <br />
        <form
          className="contact-form"
          name="gform"
          id="gform"
          encType="text/plain"
          target="hidden_iframe"
          onSubmit={onSubmit}
          action="https://docs.google.com/forms/d/e/1FAIpQLSdc2H-oTxmpkTGLb5yQf-ZLbwZgoi2dmc2DNgL2eOwZRXDdeg/formResponse"
        >
          <input
            id="entry.1996862926"
            name="entry.1996862926"
            type="text"
            className="form-control"
            placeholder="Your name"
            required
          />
          <br />
          <input
            id="entry.588828281"
            name="entry.588828281"
            type="email"
            className="form-control"
            placeholder="Your e-mail address"
            required
          />
          <br />
          <textarea
            id="entry.1701379251"
            name="entry.1701379251"
            className="form-control"
            placeholder="Your message"
            required
          ></textarea>
          <br />
          <input
            id="submit"
            type="submit"
            className="form-control submit"
            value="SEND"
          />
        </form>
        <br />
        <iframe
          name="hidden_iframe"
          id="hidden_iframe"
          onLoad={onLoad}
        ></iframe>
      </div>
    </section>
  );
};

export default Contact;
