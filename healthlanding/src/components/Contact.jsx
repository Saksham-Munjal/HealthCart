import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, MessageCircle,  } from "lucide-react";
import { toast } from "react-toastify";
import api from "../utils/api";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try{
       const res = await api.post("/contact", form);
      toast.success("Message sent successfully");
      setForm({ name: "", email: "", message: "" });
    }
    catch(err){
      toast.error(err.response?.data?.msg || "Failed to send message");
    }

    
  };

  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-900 min-h-screen">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-10 dark:text-white">
          Contact Us
        </h2>

        <div className="grid md:grid-cols-2 gap-10">
          
          <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-md">
            <h3 className="text-2xl font-semibold mb-6 dark:text-white">
              Send Us a Message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-5">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={form.name}
                onChange={handleChange}
                className="w-full p-3 rounded-lg border dark:bg-gray-700 dark:text-white"
                required
              />

              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={form.email}
                onChange={handleChange}
                className="w-full p-3 rounded-lg border dark:bg-gray-700 dark:text-white"
                required
              />

              <textarea
                name="message"
                placeholder="Your Message"
                value={form.message}
                onChange={handleChange}
                className="w-full p-3 rounded-lg border h-32 dark:bg-gray-700 dark:text-white"
                required
              />

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition"
              >
                <Send className="w-5 h-5" />
                Send Message
              </button>
            </form>
          </div>

          
          <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-md space-y-6">
            <h3 className="text-2xl font-semibold mb-4 dark:text-white">
              Contact Information
            </h3>

            <div className="flex items-center gap-4">
              <Phone className="w-6 h-6 text-green-600" />
              <p className="dark:text-gray-300">+91 63975 50775</p>
            </div>

            <div className="flex items-center gap-4">
              <Mail className="w-6 h-6 text-green-600" />
              <p className="dark:text-gray-300">support@healthyweb.com</p>
            </div>

            <div className="flex items-center gap-4">
              <MapPin className="w-6 h-6 text-green-600" />
              <p className="dark:text-gray-300">New Delhi, India</p>
            </div>

            {/* CTA BUTTONS */}
            <div className="flex flex-col gap-3 mt-6">
              <a
                href="tel:+91 6397550775"
                className="bg-green-600 text-white py-3 rounded-lg text-center hover:bg-green-700 transition"
              >
                Call Now
              </a>

              <a
                href="mailto:support@healthyweb.com"
                className="bg-blue-600 text-white py-3 rounded-lg text-center hover:bg-blue-700 transition"
              >
                Email Us
              </a>

              <a
                href="https://wa.me/916397550775"
                target="_blank"
                className="flex items-center justify-center gap-2 bg-green-500 text-white py-3 rounded-lg hover:bg-green-600 transition"
              >
                <MessageCircle className="w-5 h-5" /> WhatsApp
              </a>
            </div>
          </div>
        </div>

       
        
      </div>
    </section>
  );
}

export default Contact;
