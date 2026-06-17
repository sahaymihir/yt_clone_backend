const authMiddleware = async (req,res,next) => {
    const token = req.cookies.jwt;
    // Will do later
};

export default authMiddleware;