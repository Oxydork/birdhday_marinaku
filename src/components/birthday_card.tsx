import { AnimatePresence, motion } from "framer-motion";
import { Dancing_Script } from "next/font/google";
import Image from "next/image";
import { useEffect, useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { Typewriter } from "react-simple-typewriter";
import Swal from "sweetalert2";

interface BirthdayCardProps {
  name: string;
}
const dancing_script = Dancing_Script({ subsets: ["latin"], weight: ["400", "700"] });

export default function BirthdayCard({ name }: BirthdayCardProps) {
  const [step, setStep] = useState(0);
  const [hiddenStars, setHiddenStars] = useState<boolean[]>(Array(4).fill(false));

  const texts = [
    ``,
    "I have special message for u",
    "Click to continue",
  ];

  const texts2 = [
    "Waitt....",
    "Read carefully, okay?",
    `🎉 Happy 24th Birthday, ${name} Sayang !`
  ];

  const ucapan = [
    "This age marks the gateway to new adventures, big decisions and dreams beginning to come true.",
    "I believe u will conquer the world in ur own unique way.",
    "Don't forget to rest, laugh, and always be the best version of yourself.",
    "I will always be here to support u."
  ];

  const ucapan2 = [
    "May all ur prayers and wishes come true, amiin.",
    "Stay healthy, take care of yourself dear"
  ]

  const ucapan3 = [
    "Warm regards,",
    "Iannn",
  ]

  // Function to move to the next step after a delay
  const nextStep = (text: string, stepIndex: number) => {
    let timePerChar = 100;
    if (stepIndex == 2) {
      timePerChar = 60;
    }
    let delay = text.length * timePerChar;
    if (stepIndex == 6 || stepIndex == 11) {
      delay = delay + 6000;
    }

    setTimeout(() => {
      setStep(stepIndex);
    }, delay);
  };

  // Trigger next step automatically  
  useEffect(() => {
    if (step === 0) nextStep(texts[0], 1);
    else if (step === 1) nextStep(texts[1], 2);
    else if (step === 5) {
      const t = texts2.join(" ");
      nextStep(t, 6);
    }
    else if (step === 6) nextStep(ucapan[0], 7);
    else if (step === 7) nextStep(ucapan[1], 8);
    else if (step === 8) nextStep(ucapan[2], 9);
    else if (step === 10) {
      const t = ucapan2.join(" ");
      nextStep(t, 11);
    }
  }, [step]);

  useEffect(() => {
    if (hiddenStars.every((isHidden) => isHidden)) {
      console.log("All stars are hidden!");
      setTimeout(() => {
        setStep(5);
      }, 500);
    }
  }, [hiddenStars]);

  const showAlertKado = () => {
    Swal.fire({
      title: `${name}, do you want a gift? 🎁`,
      iconHtml: `<img src="/char3.gif" width="150" height="150" alt="icon" />`,
      showCancelButton: true,
      confirmButtonText: "Yesss! 🎉",
      cancelButtonText: "Nope 🙅‍♂️",
      customClass: {
        popup: "rounded-lg shadow-lg bg-white text-primary", // Custom styling
        icon: "border-0 w-49 h-49",
        confirmButton: "bg-blue-500 text-white px-4 py-2 rounded-full",
        cancelButton: "bg-red-500 text-white px-4 py-2 rounded-full",
      },
    }).then((result) => {
      if (result.isConfirmed) {
        Swal.fire({
          position: "center",
          iconHtml: `<img src="/char2.gif" width="150" height="150" alt="icon" class="swal2-icon-custom" />`,
          title: "You’re grown up now, no more gifts needed 😜",
          showConfirmButton: false,
          timer: 2000,
          timerProgressBar: true,
          customClass: {
            popup: "rounded-lg shadow-lg bg-white text-primary",
          },
        }).then(() => {
          setStep(10);
        });
      } else if (result.isDismissed) {
        Swal.fire({
          position: "center",
          iconHtml: `<img src="/char1.gif" width="150" height="150" alt="icon" class="swal2-icon-custom" />`,
          title: "Aww, that’s okay 😢",
          showConfirmButton: false,
          timer: 2000,
          timerProgressBar: true,
          customClass: {
            popup: "rounded-lg shadow-lg bg-white text-primary",
          },
        }).then(() => {
          setStep(10);
        });
      }
    });
  };


  const phoneNumber = "6283138838961";

  const openWhatsApp = () => {
    const url = `https://wa.me/${phoneNumber}`;
    window.open(url, "_blank");
  };

  return (
    <div className="flex flex-col h-screen items-center md:justify-center">
      <div className="w-150 h-150 rounded-full overflow-hidden border border-white border-1px p-1 shadow-lg shadow-pink-500">
        <div className="w-150 h-150 rounded-full overflow-hidden shadow-lg shadow-pink-500">
          <Image src={'/foto_1.jpg'} alt="Bubu" width={150} height={150} />
        </div>
      </div>

      <div className="text-center mt-4 md:mt-6 items-center">
        {step >= 0 && (
          <h1 className="text-xl md:text-3xl">
            <Typewriter words={[texts[0]]} typeSpeed={60} deleteSpeed={50} delaySpeed={1000} />
          </h1>
        )}
        {step >= 1 && (
          <motion.div
            className="mt-4 md:mt-6 card bg-gray-800 rounded-tl-3xl max-w-lg m-4 rounded-br-3xl shadow-lg p-8 outline outline-2 outline-white outline-offset-8"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="card-body text-center">
              {step >= 1 && step < 4 && (
                <motion.p
                  className="card-title text-xl text-white"
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                >
                  <Typewriter words={[texts[1]]} typeSpeed={50} deleteSpeed={40} delaySpeed={1000} />
                </motion.p>
              )}

              {step >= 2 && step < 4 && (
                <motion.div
                  className="flex justify-end  mt-4 md:mt-6"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                >
                  <p onClick={() => setStep(4)} className="text-white text-base underline text-right cursor-pointer">
                    {texts[2]}
                  </p>

                </motion.div>
              )}

              {step == 4 && (
                <motion.p
                  className="card-title text-xl text-white"
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                >
                  <p>Hit these stars below!</p>
                  <div className="flex flex-row items-center justify-center mt-4 w-full">
                    <div className="flex">
                      <AnimatePresence>
                        {Array.from({ length: 4 }, (_, i) => (
                          !hiddenStars[i] && (
                            <motion.img
                              key={i}
                              className="mx-2"
                              src="/star.svg" alt="star"
                              width={32}
                              height={32}
                              initial={{ opacity: 1, scale: 1 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0, scale: 0.5 }}
                              transition={{ duration: 0.5, ease: "easeInOut" }}
                              onClick={() => {
                                setHiddenStars((prev) =>
                                  prev.map((v, index) => (index === i ? true : v))
                                );

                              }}
                            />
                          )
                        ))}
                      </AnimatePresence>
                    </div>
                  </div>
                </motion.p>
              )}
              <AnimatePresence>
                {step >= 5 && step < 11 && (
                  <motion.div
                    className="card-title text-xl text-white"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.5 }}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                  >
                    <Typewriter words={texts2} typeSpeed={50} deleteSpeed={40} delaySpeed={1000} />
                    {step >= 6 && step < 10 && (
                      <p className="text-base mt-3">
                        <Typewriter words={[ucapan[0]]} typeSpeed={80} deleteSpeed={40} delaySpeed={1000} />
                        <br /><br />
                        {step >= 7 && step < 10 && (
                          <Typewriter words={[ucapan[1]]} typeSpeed={80} deleteSpeed={40} delaySpeed={1000} />
                        )}
                        <br /><br />
                        {step >= 8 && step < 10 && (
                          <Typewriter words={[ucapan[2]]} typeSpeed={80} deleteSpeed={40} delaySpeed={1000} />
                        )}
                      </p>
                    )}
                    {step == 10 && (
                      <p className="text-base mt-3">
                        <Typewriter words={ucapan2} typeSpeed={80} deleteSpeed={40} delaySpeed={1000} />
                      </p>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
              {step >= 11 && (

                <motion.div
                  className="card-title text-xl text-white"
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                >
                  <h1 className={`md:text-4xl md:m-8 ${dancing_script.className} font-bold`}>
                    {ucapan3[0]}
                    <br />
                    {ucapan3[1]}
                  </h1>
                </motion.div>
              )}
            </div>
          </motion.div>
        )
        }
      </div >
      {step === 9 && (
        <AnimatePresence>
          <motion.div
            className="cursor-pointer mt-4 md:mt-6 card bg-gray-800 hover:bg-gray-600 rounded-tl-xl max-w-lg m-4 rounded-br-xl shadow-lg px-8 py-2 outline outline-2 outline-white outline-offset-4"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            onClick={() => {
              // setStep(10);
              showAlertKado();
            }}
          >
            <div className="card-title">
              Next
            </div>
          </motion.div>
        </AnimatePresence>
      )}
      {step === 11 && (
        <AnimatePresence>
          <motion.div
            className="cursor-pointer text-white hover:text-green-400 transition duration-300 mt-4 md:mt-6 card bg-gray-800 hover:bg-gray-600 rounded-tl-xl max-w-lg m-4 rounded-br-xl shadow-lg px-8 py-2 outline outline-2 outline-white outline-offset-4"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            onClick={openWhatsApp}
          >
            <div className="card-title flex items-center gap-2">
              <FaWhatsapp className="text-xl" />
              Reply
            </div>
          </motion.div>
        </AnimatePresence>
      )}
    </div >
  );
}
