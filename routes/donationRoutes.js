import express from "express";

import {
  saveDonation,
  getOrganizationDonations
} from "../controllers/donationController.js";

const router = express.Router();


// Create donation
router.post("/", saveDonation);


// Get donations for organization
router.get(
  "/organization/:organizationId",
  getOrganizationDonations
);


export default router;