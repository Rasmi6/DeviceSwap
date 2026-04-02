import React, { useState } from "react";
import Header from "./Header";
import Footer from "./Footer";

const Sell = () => {
  const [deviceName, setDeviceName] = useState("");
  const [condition, setCondition] = useState("");
  const [price, setPrice] = useState("");
  const [email, setEmail] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [submittedDevice, setSubmittedDevice] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (price <= 0) {
      alert("Price must be greater than £0");
      return;
    }

    const deviceData = {
      deviceName,
      condition,
      price: Number(price),
      email,
      description
    };

    setLoading(true);
    setSuccess(false);

    try {
      const response = await fetch("http://localhost:8080/devices", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(deviceData)
      });

      const result = await response.json();

      setSubmittedDevice(result);
      setSuccess(true);

      // Clear form
      setDeviceName("");
      setCondition("");
      setPrice("");
      setEmail("");
      setDescription("");
      setImage(null);

    } catch (error) {
      console.error(error);
      alert("Submission failed.");
    }

    setLoading(false);
  };

  return (
    <>
      <Header />

      {/* ✅ TOP BANNER */}
      <section id="sell-banner">
        <img
          src="/images/sellpage.png"
          alt="Sell Your Device Banner"
          className="sell-banner-img"
        />
        <div className="sell-banner-text">
          <h2>Sell Your Device Easily</h2>
          <p>List your gadgets and get offers from buyers instantly!</p>
        </div>
      </section>

      {/* ✅ FORM SECTION */}
      <section className="how-it-works sell-form-section">
        <h2>List Your Device</h2>

        {/* Success message */}
        {success && (
          <div className="success-message">
            🎉 Device listed successfully!
          </div>
        )}

        <div className="contact-section sell-form-wrapper">
          <form onSubmit={handleSubmit}>

            <input
              type="text"
              placeholder="Device Name"
              value={deviceName}
              onChange={(e) => setDeviceName(e.target.value)}
              required
            />

            <input
              type="text"
              placeholder="Condition"
              value={condition}
              onChange={(e) => setCondition(e.target.value)}
              required
            />

            <input
              type="number"
              placeholder="Expected Price (£)"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              required
            />

            <input
              type="email"
              placeholder="Your Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <textarea
              rows="4"
              placeholder="Additional Info"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />

            {/* Image upload (frontend only) */}
           <input
  type="file"
  accept="image/*"
  onChange={(e) => setImage(e.target.files[0])}
/>

{image && (
  <div style={{ marginTop: "10px" }}>
    <p>Preview:</p>
    <img
      src={URL.createObjectURL(image)}
      alt="Preview"
      style={{ width: "180px", borderRadius: "8px" }}
    />
  </div>
)}

            <button type="submit" disabled={loading}>
              {loading ? "Submitting..." : "List Device"}
            </button>

          </form>
        </div>

        {/* Confirmation card */}
        {submittedDevice && (
          <div className="confirmation-card">
            <h3>📱 Your Listing</h3>
            <p><strong>{submittedDevice.deviceName}</strong></p>
            <p>Condition: {submittedDevice.condition}</p>
            <p>Price: £{submittedDevice.price}</p>
            <p>{submittedDevice.description}</p>
            <p>Contact: {submittedDevice.email}</p>
          </div>
        )}

      </section>

      <Footer />
    </>
  );
};

export default Sell;