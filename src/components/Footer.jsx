import { FaLinkedin, FaGithub, FaInstagram } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-white border  py-5 md:py-10 mt-27 lg:mt-0">
      <div className="max-w-7xl mx-auto px-6 sm:px-6 md:px-20 text-center">

        {/* Social Icons */}
        <div className="
          flex justify-center items-center 
          gap-8 
          text-2xl 
          mb-8
          sm:text-2xl
          lg:gap-8 lg:text-2xl
        ">
          
          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/feed/"
            target="_blank"
            rel="noreferrer"
            className="
              p-3 rounded-full bg-white shadow-sm
              text-gray-600 
              hover:text-blue-600 
              hover:scale-125 
              transition duration-300
              lg:bg-transparent lg:shadow-none lg:p-0
            "
          >
            <FaLinkedin />
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/tejavardhanvaka-debug"
            target="_blank"
            rel="noreferrer"
            className="
              p-3 rounded-full bg-white shadow-sm
              text-gray-600 
              hover:text-black 
              hover:scale-125 
              transition duration-300
              lg:bg-transparent lg:shadow-none lg:p-0
            "
          >
            <FaGithub />
          </a>

          {/* Instagram */}
          <a
            href="#"
            target="_blank"
            rel="noreferrer"
            className="
              p-3 rounded-full bg-white shadow-sm
              text-gray-600 
              hover:text-pink-500 
              hover:scale-125 
              transition duration-300
              lg:bg-transparent lg:shadow-none lg:p-0
            "
          >
            <FaInstagram />
          </a>
        </div>

        {/* Copyright */}
        <p className="text-gray-500 text-sm sm:text-sm">
          © {new Date().getFullYear()} Vaka Teja Vardhan. All Rights Reserved.
        </p>

      </div>
    </footer>
  );
}

export default Footer;