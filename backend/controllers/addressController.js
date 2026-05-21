import Address from "../models/Address.js";


// ================= SAVE ADDRESS =================
export const saveAddress = async (req, res) => {

    try {

        const address = await Address.create(req.body);

        res.json({
            message: "Address saved successfully",
            address
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Error saving address",
            error
        });
    }
};



// ================= GET USER ADDRESSES =================
export const getAddresses = async (req, res) => {

    try {

        const addresses = await Address.find({
            userId: req.params.userId
        });

        res.json(addresses);

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Error fetching addresses",
            error
        });
    }
};