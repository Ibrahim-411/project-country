export const Contact = () => {
  const formSubmit = (FormData) => {
    const inputData = Object.fromEntries(FormData.entries());
    console.log(inputData);
  };

  return (
    <section className="section-contact">
      <h2 className="container-title">Contact Us</h2>
      <div className="contact-wrapper container">
        <form action={formSubmit}>
          <input
            className="form-control"
            type="text"
            required
            autoComplete="off"
            placeholder="Enter Your Name"
            name="username"
          />

          <input
            className="form-control"
            type="email"
            required
            autoComplete="off"
            placeholder="Enter Your Email"
            name="email"
          />

          <textarea
            name="message"
            className="form-control"
            rows="10"
            placeholder="Enter Your Message"
            required
            autoComplete="false"
          ></textarea>

          <button type="submit" value="send">
            Send
          </button>
        </form>
      </div>
    </section>
  );
};
