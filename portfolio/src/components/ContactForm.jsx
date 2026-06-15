function ContactForm() {
    return (
        <form className="contact-form" data-reveal="up">
            <div className="form-group">
                <label htmlFor="name">Name</label>
                <input type="text" id="name" name="name" placeholder="Your name" required />
            </div>
            <div className="form-group">
                <label htmlFor="email">Email</label>
                <input type="email" id="email" name="email" placeholder="you@example.com" required />
            </div>
            <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" rows="5" placeholder="Tell me about your project" required></textarea>
            </div>
            <button type="submit">Send Message</button>
        </form>
    );
}
export default ContactForm;
