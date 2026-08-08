const getAllUsers = (req, res) => {

    res.status(200).json({
        success: true,
        message: "All Users fetched successfully",
        data: []
    });

};

module.exports = {
    getAllUsers
};