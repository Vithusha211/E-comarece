const productModel = require('../models/produtModel');

// get products API - /api/v1/products
// get products API - /api/v1/products
exports.getProducts = async (req, res, next) => {
    try {
        const query = req.query.keyword
            ? { name: { $regex: req.query.keyword, $options: 'i' } }
            : {};

        const products = await productModel.find(query);

        res.json({
            success: true,
            products
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching products'
        });
    }
};



//get single products API-/api/v1/products/:id
exports.getSingleProducts=async(req, res, next) => {
try{
    const products =await productModel.findById(req.params.id);
    
   
   res.json({
        success: true,
        products
    })

}catch (erorr){
     res.status(404).json({
            success: false,
            message: 'Unable to get Product with that ID'
        })
}


}
   