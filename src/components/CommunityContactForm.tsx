function CommunityContactForm(){
    return(
        <section>
            <h2>Contact the Community Team</h2>
            <p>
                Use this form to get in touch with our organization. We usually respond within a few days.
            </p>

            <form>
                <div>
                    <label htmlFor="name">Name:</label>
                    <input type="text" id="name" placeholder="your full name" required />
                </div>

                <br/>

                <div>
                    <label htmlFor="email">Email:</label>
                    <input type="email" id="email" placeholder="you@example.org" required />
                </div>

                <br/>

                <div>
                    <label htmlFor="message">Message:</label>
                    <textarea id="message" placeholder="How can we help you?" required />
                </div>

                <br/>
                
                <button type="submit">Send Message</button>

            </form>
        </section>
    );
}

export default CommunityContactForm;