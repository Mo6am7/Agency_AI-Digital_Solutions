import { useState } from "react";
import Tittle from "../Tittle/Tittle";
import assets from "../../assets/assets";
import toast from "react-hot-toast";

const ContactUs = () => {
  const [result, setResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "61465dc3-cc82-4a6e-a58e-6581248f72d7");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const data = await response.json();

      if (data.success) {
        toast.success("Thank you for your Submission!");
        event.target.reset();
      } else {
        toast.error(data.message || "Submission failed");
      }
    } catch (error) {
      console.error(error);
      toast.error("An error occurred while submitting.");
    } finally {
      setResult("");
    }
  };

  return (
    <div
      id="contact-us"
      className="flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 pt-30 text-gray-700 dark:text-white"
    >
      <Tittle
        title="Reach out to us"
        desc="From strategy to execution, we craft digital solutions that move your business forward."
      />

      <form
        onSubmit={onSubmit}
        className="grid sm:grid-cols-2 gap-3 max-w-2xl w-full"
      >
        <div>
          <p className="mb-2 text-sm font-medium"> Your Name </p>
          <div
            className="flex pl-3 rounded-lg
           border border-gray-300
            dark:border-gray-600"
          >
            <img src={assets.person_icon} alt="" />
            <input
              type="text"
              name="name"
              placeholder="Enter Your Name"
              className="w-full p-3 text-sm outline-none"
              required
            />
          </div>
        </div>
        <div>
          <p className="mb-2 text-sm font-medium"> Email ID </p>
          <div
            className="flex pl-3 rounded-lg
           border border-gray-300
            dark:border-gray-600"
          >
            <img src={assets.email_icon_icon} alt="" />
            <input
              type="email"
              name="email"
              placeholder="Enter Your Email"
              className="w-full p-3 text-sm outline-none"
              required
            />
          </div>
        </div>
        <div className="sm:col-span-2">
          <p className="mb-2 text-sm font-medium"> Message </p>
          <textarea
            name="message"
            rows={8}
            placeholder="Enter Your Message"
            className="w-full p-3 text-sm outline-none rounded-lg border border-gray-300 dark:border-gray-600"
            required
          />
        </div>
        <button
          type="submit"
          className="w-max flex items-center gap-2 bg-gradient-to-r from-pink-500 to-rose-500 text-white text-sm font-medium px-6 py-3 rounded-full shadow-lg shadow-pink-500/30 transition-all duration-300 hover:scale-105 hover:-translate-y-0.5 cursor-pointer"
        >
          Submit <img src={assets.arrow_icon} alt="" className="w-4" />
        </button>
        <span className="text-sm font-medium mt-2">{result}</span>
      </form>
    </div>
  );
};

export default ContactUs;
