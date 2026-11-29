import {
  createDonation,
  getDonationsByOrganization
} from "../models/donationModel.js";

// =========================
// CREATE DONATION
// =========================

export const saveDonation = async (req, res) => {

  try {

    await createDonation(req.body);

    return res.status(201).json({
      success: true,
      message: "Donation Submitted Successfully"
    });

  } catch (error) {

    console.log("❌ CREATE DONATION ERROR:", error);

    return res.status(500).json({
      success: false,
      message: error.message
    });

  }

};


// =========================
// GET ORGANIZATION DONATIONS
// =========================

export const getOrganizationDonations = async (req, res) => {

  try {

    const { organizationId } = req.params;

    const donations =
      await getDonationsByOrganization(organizationId);

    return res.status(200).json({
      success: true,
      donations
    });

  } catch (error) {

    console.log(
      "❌ GET ORGANIZATION DONATIONS ERROR:",
      error
    );

    return res.status(500).json({
      success: false,
      message: error.message
    });

  }

};