const Info = require("../model/info");

exports.testDataById = async (req, res) => {
  try {

    // URL se id nikal rahe hain
    const id = req.params.id;

    // database me id se data search
    const data = await Info.findById(id);

    // agar data nahi mila
    if (!data) {
      return res.status(404).json({
        success: false,
        message: "Data not found"
      });
    }

    // success response
    res.status(200).json({
      success: true,
      data: data
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: "Error fetching data"
    });

  }
};