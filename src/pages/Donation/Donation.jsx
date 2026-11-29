import { useState } from "react";
import DonationIntro from "../../components/DonationIntro";
import DonationHome from "./DonationHome";

const Donation = () => {

  const [showIntro, setShowIntro] = useState(true);

  if (showIntro) {
    return (
      <DonationIntro
        onFinish={() => setShowIntro(false)}
      />
    );
  }

  return <DonationHome />;

};

export default Donation;