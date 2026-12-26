function Contact() {
  const inputStyle = "w-full p-3 rounded-lg bg-gray-900 border border-gray-600 text-white focus:border-blue-400";

  return (
    <section id="contact" className="bg-gray-800 text-white px-6 py-24">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-blue-400 mb-8">Contact me</h2>
        <div className="grid md:grid-cols-2 gap-10">
          <div>
            <p className="text-gray-300 leading-relaxed mb-6 max-w-md">
              I'm open to part-time student jobs, internships and collaborations in software development, AI and data analysis. If you'd like to talk about a project or an opportunity, feel free to reach out.
            </p>
            <p className="text-gray-300 mb-2"><i className="fa-solid fa-location-dot text-blue-400 mr-2" aria-hidden="true" /> Villach, Austria</p>
            <p className="text-gray-300 mb-6">Available for part-time work alongside my studies.</p>
            <a className="text-blue-300 hover:underline break-all" href="mailto:jasbirsgh576@gmail.com">jasbirsgh576@gmail.com</a>
            <div className="flex flex-wrap gap-5 mt-7">
              <a className="hover:text-blue-400" href="https://github.com/Jasbir012" target="_blank" rel="noopener noreferrer"><i className="fa-brands fa-github mr-2" aria-hidden="true" />GitHub</a>
              <a className="hover:text-blue-400" href="https://www.linkedin.com/in/jasbir-singh12/" target="_blank" rel="noopener noreferrer"><i className="fa-brands fa-linkedin mr-2" aria-hidden="true" />LinkedIn</a>
              <a className="hover:text-blue-400" href="https://nightmare1n.itch.io/" target="_blank" rel="noopener noreferrer"><i className="fa-brands fa-itch-io mr-2" aria-hidden="true" />itch.io</a>
            </div>
          </div>
          <form action="https://api.web3forms.com/submit" method="POST" className="rounded-xl p-6 bg-gray-900 border border-gray-700 space-y-4">
            <input type="hidden" name="access_key" value="890b0301-b79d-4c03-8027-48437a617961" />
            <input type="hidden" name="subject" value="Message from portfolio website" />
            <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
            <div>
              <label htmlFor="contact-name" className="block mb-2 text-gray-300">Name</label>
              <input id="contact-name" autoComplete="name" name="name" type="text" required className={inputStyle} />
            </div>
            <div>
              <label htmlFor="contact-email" className="block mb-2 text-gray-300">Email</label>
              <input id="contact-email" autoComplete="email" name="email" type="email" required className={inputStyle} />
            </div>
            <div>
              <label htmlFor="contact-message" className="block mb-2 text-gray-300">Message</label>
              <textarea id="contact-message" name="message" rows="5" required className={inputStyle} />
            </div>
            <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 transition-colors py-3 rounded-lg font-semibold">Send message</button>
            <p className="text-xs text-gray-400">Messages are delivered through Web3Forms.</p>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
