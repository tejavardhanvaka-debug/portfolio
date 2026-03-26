import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import toast from "react-hot-toast";
import { TypeAnimation } from "react-type-animation";

const Contact = () => {
  const form = useRef();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const loadingToast = toast.loading("Sending message...");

    try {
      // ✅ Debug logs (no logic change)
      console.log("Service ID:", import.meta.env.VITE_SERVICE_ID);
      console.log("Template ID:", import.meta.env.VITE_TEMPLATE_ID);
      console.log("Public Key:", import.meta.env.VITE_PUBLIC_KEY);

      await emailjs.sendForm(
        import.meta.env.VITE_SERVICE_ID,
        import.meta.env.VITE_TEMPLATE_ID,
        form.current,
        import.meta.env.VITE_PUBLIC_KEY
      );

      toast.dismiss(loadingToast);
      toast.success("Message sent successfully");
      form.current.reset();
    } catch (error) {
      toast.dismiss(loadingToast);
      toast.error("Failed to send message");

      // ✅ Better error logging (important for your 412 issue)
      console.error("EmailJS Error:", error);
      if (error?.text) {
        console.error("Error Text:", error.text);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="min-h-screen flex items-center px-6 lg:px-20 py-24 bg-gray-50"
    >
      <div className="grid md:grid-cols-2 gap-20 w-full max-w-7xl mx-auto">

        {/* LEFT SIDE */}
        <div className="flex flex-col justify-center space-y-6">
          <h2 className="text-5xl font-bold text-gray-900">
            <TypeAnimation
              sequence={["Get In Touch", 2000]}
              speed={40}
              wrapper="span"
              repeat={Infinity}
            />
          </h2>

          <p className="text-gray-500 text-lg leading-relaxed">
            <TypeAnimation
              sequence={[
                "Feel free to contact me for collaborations, project discussions, or just to say hello 👋",
                2000,
              ]}
              speed={60}
              wrapper="span"
              repeat={Infinity}
            />
          </p>

          <div className="space-y-3 text-gray-700 text-lg">
            <p>
              <TypeAnimation
                sequence={["📧 tejavardhanvaka@gmail.com", 2000]}
                speed={60}
                wrapper="span"
                repeat={Infinity}
              />
            </p>

            <p>
              <TypeAnimation
                sequence={["📱 +91 9182306877", 2000]}
                speed={60}
                wrapper="span"
                repeat={Infinity}
              />
            </p>
          </div>
        </div>

        {/* RIGHT SIDE FORM */}
        <form
          ref={form}
          onSubmit={handleSubmit}
          className="bg-white shadow-xl rounded-2xl p-10 space-y-6"
        >
          <div className="grid md:grid-cols-2 gap-6">

            <div>
              <label className="text-sm font-medium text-gray-600">
                Name *
              </label>
              <input
                type="text"
                name="from_name"
                required
                placeholder="Enter your name"
                className="w-full mt-2 border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black transition"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-gray-600">
                Email *
              </label>
              <input
                type="email"
                name="from_email"
                required
                placeholder="Enter your email"
                className="w-full mt-2 border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black transition"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-gray-600">
                Phone
              </label>
              <input
                type="text"
                name="phone"
                placeholder="Enter phone number"
                className="w-full mt-2 border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black transition"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-gray-600">
                Subject
              </label>
              <input
                type="text"
                name="subject"
                placeholder="Type subject"
                className="w-full mt-2 border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black transition"
              />
            </div>

          </div>

          <div>
            <label className="text-sm font-medium text-gray-600">
              Message
            </label>
            <textarea
              name="message"
              rows="4"
              required
              placeholder="Type your message..."
              className="w-full mt-2 border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black transition resize-none"
            ></textarea>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition duration-300 disabled:opacity-50"
          >
            {loading ? "Sending..." : "Send Message"}
          </button>

        </form>
      </div>
    </section>
  );
};

export default Contact;