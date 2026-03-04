const Info = require("../model/info");

exports.deleteTest = async (req, res) => {
  try {

    // URL se id nikalna
    const id = req.params.id;

    // database se delete karna
    const deletedData = await Info.findByIdAndDelete(id);

    // agar data nahi mila
    if (!deletedData) {
      return res.status(404).json({
        success: false,
        message: "Data not found"
      });
    }

    // success response
    res.status(200).json({
      success: true,
      message: "Data deleted successfully"
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server error"
    });

  }
};