export default function Contact() {
    return (
      <div>
        <h1>Contact Me</h1>
  
        <p>Email: your-email@example.com</p>
        <p>Phone: Your Phone Number</p>
  
        <form>
          <label>Name:</label>
          <br />
          <input type="text" />
  
          <br />
          <br />
  
          <label>Email:</label>
          <br />
          <input type="email" />
  
          <br />
          <br />
  
          <label>Message:</label>
          <br />
          <textarea></textarea>
  
          <br />
          <br />
  
          <button type="submit">Send Message</button>
        </form>
      </div>
    );
  }