import { useEffect, useState } from "react";
import "./DonationIntro.css";

const DonationIntro = ({ onFinish }) => {

  const [hide, setHide] = useState(false);

  useEffect(() => {

    const timer = setTimeout(() => {
      setHide(true);

      setTimeout(() => {
        onFinish();
      }, 600);

    }, 5000);

    return () => clearTimeout(timer);

  }, []);

  return (

    <div className={`intro-container ${hide ? "hide" : ""}`}>

      <video
        autoPlay
        muted
        playsInline
      >
        <source
          src="assets\Hands_throwing_donation_box_202608011047.mp4"
          type="video/mp4"
        />
      </video>

    </div>

  );

};

export default DonationIntro;