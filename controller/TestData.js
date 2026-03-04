const Info = require("../model/info");

exports.getTestData = async (req,res)=>{
    try{

        const data = await Info.find();

        res.status(200).json({
            success:true,
            data:data
        });

    }catch(error){

        res.status(500).json({
            success:false,
            message:"Error fetching data"
        });

    }
};