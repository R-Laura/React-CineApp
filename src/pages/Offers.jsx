import { useEffect } from "react";

export default function Offers() {
  useEffect(() => {
    document.title = "Offers | CineApp";
  }, []);


  return (
    <div className="main-content">
      {/* Hero Section */}
      <section className="hero">
        <h1>🎬 Special offers</h1>
        <p>
          Take advantage of our exclusive offers and enjoy the ultimate cinema experience 🍿✨
        </p>
      </section>

      {/* Promos Content */}
      <div className="about-content">
        <section className="about-section">
          <h2>🎟️ Cinema Combo</h2>
          <p>
            Double ticket + snack combo 🍔🥤 at a special price.
            Perfect for a movie night with your favorite person 💛
          </p>
        </section>

        <section className="about-section">
          <h2>⭐ VIP Premiere</h2>
          <p>
            Be the first to watch the big releases 🎥
            Exclusive access with popcorn and drink included 🥳
          </p>
        </section>

        <section className="about-section">
          <h2>💳 Annual Membership</h2>
          <p>
            Unlimited access to screenings and exclusive discounts all year long 🚀
            Your ultimate pass to the world of cinema! 🎞️
          </p>
        </section>

        <section className="about-section">
          <h2>👫 Special Invitation</h2>
          <p>
            Come with a friend and both enjoy 50% off tickets 💥
            Perfect for reliving the classics on the big screen 🎬
          </p>
        </section>
      </div>
    </div>
  );
}
