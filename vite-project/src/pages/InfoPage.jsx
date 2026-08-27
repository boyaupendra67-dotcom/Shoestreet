import { Link } from "react-router-dom";

const pageContent = {
  contact: {
    eyebrow: "WE ARE HERE TO HELP",
    title: "Contact Us",
    intro: "Our team is ready to help with your order, account, or product questions.",
    sections: [
      ["Customer care", "Email us at support@shoestreet.com and we will reply within one business day."],
      ["Call us", "+91 98765 43210\nMonday to Saturday, 10:00 AM to 6:00 PM"],
      ["Visit us online", "Browse the latest collections, check your order details, or start a return from your account."]
    ]
  },
  shipping: {
    eyebrow: "DELIVERY INFORMATION",
    title: "Shipping",
    intro: "Simple, reliable delivery for every ShoeStreet order.",
    sections: [
      ["Delivery time", "Orders usually arrive within 3 to 7 business days, depending on your location."],
      ["Shipping charges", "Delivery is free on orders above ₹3,000. A ₹99 delivery fee applies to smaller orders."],
      ["Order updates", "You will receive delivery updates using the contact details entered during checkout."]
    ]
  },
  returns: {
    eyebrow: "EASY RETURNS",
    title: "Returns",
    intro: "Not the right fit? We make returns straightforward.",
    sections: [
      ["Return window", "Request a return within 7 days of delivery. Items must be unworn and returned with their original packaging."],
      ["How to start", "Contact customer care with your order number and the reason for your return. Our team will guide you through the next steps."],
      ["Refunds", "Approved refunds are issued to the original payment method after the returned item is inspected."]
    ]
  },
  faq: {
    eyebrow: "QUICK ANSWERS",
    title: "Frequently Asked Questions",
    intro: "Find answers to the questions our customers ask most often.",
    sections: [
      ["Can I change my order?", "Contact us as soon as possible. We can help before the order enters dispatch."],
      ["How do I choose my size?", "Check the size options on the product page and choose the size you normally wear. Our team can help if you are between sizes."],
      ["Can I cancel an order?", "Contact customer care before dispatch. Once an order has shipped, you can request a return after delivery."]
    ]
  }
};

export default function InfoPage({ type }) {
  const content = pageContent[type];

  return (
    <main className="info-page">
      <section className="info-content" aria-labelledby="info-title">
        <span className="eyebrow">{content.eyebrow}</span>
        <h1 id="info-title">{content.title}</h1>
        <p className="info-intro">{content.intro}</p>

        <div className="info-sections">
          {content.sections.map(([heading, text]) => (
            <article className="info-section" key={heading}>
              <h2>{heading}</h2>
              <p>{text}</p>
            </article>
          ))}
        </div>

        <Link className="info-back" to="/">Back to home</Link>
      </section>
    </main>
  );
}