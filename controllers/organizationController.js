import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

import {
  createOrganization,
  findOrganizationByEmail,
  getReportsByDistrict,
  getOrganizationsByCategory,
  getReportsByOrganization,
  getNearbyVolunteers,
} from "../models/organizationModel.js";


// ==================================================
// REGISTER ORGANIZATION
// ==================================================

export const registerOrganization = async (req, res) => {

  try {

    const {
      organization_name,
      email,
      phone,
      password,
      type,
      district,
      address,
      latitude,
      longitude,
      description,
    } = req.body;


    if (
      !organization_name ||
      !email ||
      !phone ||
      !password ||
      !type ||
      !district
    ) {

      return res.status(400).json({
        success: false,
        message: "Please fill all required fields",
      });

    }


    const exists =
      await findOrganizationByEmail(email);


    if (exists.length > 0) {

      return res.status(400).json({
        success: false,
        message: "Email already exists",
      });

    }


    const hashedPassword =
      await bcrypt.hash(password, 10);


    await createOrganization({

      organization_name,

      email,

      phone,

      password: hashedPassword,

      type,

      district,

      address,

      latitude,

      longitude,

      description,

    });


    return res.status(201).json({

      success: true,

      message:
        "Organization Registered Successfully",

    });


  } catch (error) {

    console.error(
      "Organization Register Error:",
      error
    );


    return res.status(500).json({

      success: false,

      message: error.message,

    });

  }

};


// ==================================================
// LOGIN ORGANIZATION
// ==================================================

export const loginOrganization = async (
  req,
  res
) => {

  try {

    const {
      email,
      password,
    } = req.body;


    const result =
      await findOrganizationByEmail(email);


    if (result.length === 0) {

      return res.status(404).json({

        success: false,

        message:
          "Organization not found",

      });

    }


    const organization =
      result[0];


    const match =
      await bcrypt.compare(
        password,
        organization.password
      );


    if (!match) {

      return res.status(401).json({

        success: false,

        message:
          "Invalid Password",

      });

    }


    const token =
      jwt.sign(

        {
          id: organization.id,

          role: "Organization",
        },

        process.env.JWT_SECRET,

        {
          expiresIn: "1d",
        }

      );


    return res.status(200).json({

      success: true,

      message:
        "Login Successful",

      token,

      organization,

    });


  } catch (error) {

    console.error(
      "Organization Login Error:",
      error
    );


    return res.status(500).json({

      success: false,

      message: error.message,

    });

  }

};


// ==================================================
// GET REPORTS BY DISTRICT
// ==================================================

export const organizationReports = async (
  req,
  res
) => {

  try {

    const district =
      req.params.district;


    const reports =
      await getReportsByDistrict(
        district
      );


    return res.status(200).json({

      success: true,

      reports,

    });


  } catch (error) {

    console.error(
      "Get Organization Reports Error:",
      error
    );


    return res.status(500).json({

      success: false,

      message: error.message,

    });

  }

};


// ==================================================
// GET REPORTS FOR SPECIFIC ORGANIZATION
// ==================================================

export const organizationSpecificReports = async (
  req,
  res
) => {

  try {

    const organizationId =
      req.params.organizationId;


    console.log(
      "🏢 Organization ID:",
      organizationId
    );


    const reports =
      await getReportsByOrganization(
        organizationId
      );


    console.log(
      "📋 Organization Reports:",
      reports
    );


    return res.status(200).json({

      success: true,

      reports,

    });


  } catch (error) {

    console.error(
      "Get Organization Specific Reports Error:",
      error
    );


    return res.status(500).json({

      success: false,

      message: error.message,

    });

  }

};


// ==================================================
// GET ORGANIZATIONS BY CATEGORY
// ==================================================

export const getOrganizations = async (
  req,
  res
) => {

  try {

    const category =
      req.params.category;


    const organizations =
      await getOrganizationsByCategory(
        category
      );


    return res.status(200).json({

      success: true,

      organizations,

    });


  } catch (error) {

    console.error(
      "Get Organizations Error:",
      error
    );


    return res.status(500).json({

      success: false,

      message: error.message,

    });

  }

};


// ==================================================
// GET NEARBY VOLUNTEERS
// ==================================================

export const organizationVolunteers = async (
  req,
  res
) => {

  try {

    const organizationId =
      req.params.organizationId;


    console.log(
      "🏢 Finding volunteers for organization:",
      organizationId
    );


    const volunteers =
      await getNearbyVolunteers(
        organizationId
      );


    return res.status(200).json({

      success: true,

      volunteers,

    });


  } catch (error) {

    console.error(
      "❌ GET ORGANIZATION VOLUNTEERS ERROR:",
      error
    );


    return res.status(500).json({

      success: false,

      message: error.message,

    });

  }

};