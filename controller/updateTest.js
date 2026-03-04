const Info = require("../model/info");

exports.updateTest = async (req,res)=>{
    try{

        const id = req.params.id;

        const updatedData = await Info.findByIdAndUpdate(
            id,
            req.body,
            { new:true, runValidators:true }
        );

        if(!updatedData){
            return res.status(404).json({
                success:false,
                message:"Data not found"
            });
        }

        res.status(200).json({
            success:true,
            data:updatedData
        });

    }catch(error){

        console.error(error);

        res.status(500).json({
            success:false,
            message:"Error updating data"
        });
    }
}