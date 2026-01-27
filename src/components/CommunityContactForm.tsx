import { useState } from 'react';

type FormState = {
    name: string;
    email: string;
    message: string;
};

const initialState: FormState = {
    name: '',
    email: '',
    message: ''
};

function CommunityContactForm() {
    const [form, setForm] = useState<FormState>(initialState);
    const [status, setStatus] = useState<'idle' | 'success'>('idle');

    function handleChange(
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) {
        const { name, value } = e.target;
        setForm((prev) => ({
            ...prev,
            [name]: value
        }));
    }

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setStatus('success');
        setForm(initialState);
    }


    return (
        <section className="container">
            <div className='card'>
                <h2>Contact the Community Team</h2>
                <p>
                    Use this form to get in touch with our organization. We usually respond within a few days.
                </p>

                {status === 'success' && (
                    <p className="success" role='status'>
                        ✅ Thanks! We received your message and will get back to you soon.
                    </p>
                )}

                <form onSubmit={handleSubmit}>
                    <div className="field">
                        <label htmlFor="name">Name:</label>
                        <input
                            id="name"
                            name="name"
                            type="text"
                            placeholder="your full name"
                            value={form.name}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="field">
                        <label htmlFor="email">Email</label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            placeholder="you@example.org"
                            value={form.email}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="field">
                        <label htmlFor="message">Message</label>
                        <textarea
                            id="message"
                            name="message"
                            placeholder="How can we help you?"
                            value={form.message}
                            onChange={handleChange}
                            required
                            rows={5}
                        />
                    </div>

                    <button type="submit">Send Message</button>
                </form>
            </div>
        </section>
    );
}

export default CommunityContactForm;