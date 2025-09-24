import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

interface MailImageProps {
  onClick?: () => void;
  defaultSrc?: string;
  hoveredSrc?: string;
  message?: string;
}

export default function MailImage({
  onClick,
  defaultSrc = "/closed_mail.png",
  hoveredSrc = "/opened_mail.png",
  message = "Bukaa Pesannyaaa Sayanggku!!",
}: MailImageProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  return (
    <div
      className="container p-4 flex flex-col items-center mt-5">
      <AnimatePresence>
        {!isClicked && (
          <motion.img
            key="zoomable-image"
            src={isHovered ? hoveredSrc : defaultSrc}
            alt="Zoomable"
            className="w-64 h-64 object-cover cursor-pointer"
            initial={{ scale: 1, opacity: 1 }}
            animate={{ scale: 1 }}
            exit={{ scale: 5, opacity: 0 }}
            transition={{ duration: 1.5, ease: "easeOut" }} // Adjust duration here
            onClick={() => {
              setIsClicked(true);
              if (onClick) {
                setTimeout(() => {
                  onClick();
                }, 1000);
              }
            }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          />
        )}
      </AnimatePresence>
      {!isClicked && (
        <motion.div
          initial={{ scale: 1, opacity: 1 }}
          animate={{ scale: 1 }}
          exit={{ scale: 5, opacity: 0 }}
          transition={{ duration: 1.5, ease: "easeOut" }} // Adjust duration here
        >

          <p className="text-center text-white text-2xl md:text-3xl mt-3">
            {message}
          </p>
        </motion.div>
      )}
    </div>
  );
}
