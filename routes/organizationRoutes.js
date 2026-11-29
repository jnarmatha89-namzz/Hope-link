import express from "express";

import {
  registerOrganization,
  loginOrganization,
  organizationReports,
  getOrganizations,
  organizationSpecificReports,
  organizationVolunteers,
} from "../controllers/organizationController.js";

const router = express.Router();


// =========================
// ORGANIZATION REGISTER
// =========================

router.post(
  "/register",
  registerOrganization
);


// =========================
// ORGANIZATION LOGIN
// =========================

router.post(
  "/login",
  loginOrganization
);


// =========================
// SPECIFIC ORGANIZATION REPORTS
// =========================

router.get(
  "/reports/organization/:organizationId",
  organizationSpecificReports
);


// =========================
// REPORTS BY DISTRICT
// =========================

router.get(
  "/reports/:district",
  organizationReports
);


// =========================
// ORGANIZATIONS BY CATEGORY
// =========================

router.get(
  "/category/:category",
  getOrganizations
);


// ==================================================
// VOLUNTEERS FOR ORGANIZATION
// ==================================================

router.get(
  "/volunteers/:organizationId",
  organizationVolunteers
);


export default router;