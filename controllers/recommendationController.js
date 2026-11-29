import { getRecommendations } from "../models/recommendationModel.js";

// =========================
// GET AI RECOMMENDATIONS
// =========================

export const recommendation = async (req, res) => {

  try {

    const { category } = req.body;

    if (!category) {
      return res.status(400).json({
        success: false,
        message: "Category is required"
      });
    }

    const organizations = await getRecommendations(category);

    return res.status(200).json({
      success: true,
      recommendations: organizations
    });

  } catch (error) {

    console.log(error);

    return res.status(500).json({
      success: false,
      message: error.message
    });

  }

};