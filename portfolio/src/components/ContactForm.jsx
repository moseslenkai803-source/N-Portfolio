function ContactForm() {
    return (
        <form className="contact-form" action="https://formsubmit.co/moseslenkai803@gmail.com" method="POST" data-reveal="up">
            <input type="hidden" name="_subject" value="New portfolio contact message" />
            <input type="hidden" name="_template" value="table" />
            <input type="hidden" name="_captcha" value="false" />
            <input type="text" name="_honey" tabIndex="-1" autoComplete="off" aria-hidden="true" className="form-honey" />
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
