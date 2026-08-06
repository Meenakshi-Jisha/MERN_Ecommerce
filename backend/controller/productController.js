import Product from "../model/productModel.js";
import HandleError from "../utils/handleError.js";
import handleAysncError from "../middleware/handleAysncError.js";
import APIFunctionality from "../utils/apiFunctionality.js";
// http://localhost:8000/api/v1/product/69abbb1d53f34e?keyword=shirt

//creating Products
export const createProducts=handleAysncError(async(req,res,next)=>{
    // console.log(req.body);
    const product=await Product.create(req.body)
    res.status(201).json({
        success:true,
        product
    })
})
//get all products
export const getAllProducts=handleAysncError(async(req,res,next)=>{
    // console.log(req.query);
    const apiFunctionality=new APIFunctionality(Product.find(),req.query).search()
    // console.log(apiFunctionality);
    const products=await apiFunctionality.query
    res.status(200).json({
        success:true,
        products
    })
})
//update product
export const updateProduct=handleAysncError(async(req,res,next)=>{
    
    const product=await Product.findByIdAndUpdate(req.params.id,req.body,{
        new:true,
        runValidators:true
    })
    if(!product){
        return next(new HandleError("Product not found",404))
    }
    res.status(201).json({
        success:true,
        product
    })
    
})
//delete product
export const deleteProduct=handleAysncError(async(req,res,next)=>{
    
    const product=await Product.findByIdAndDelete(req.params.id)
    if(!product){
        return next(new HandleError("Product not found",404))

    }
    res.status(200).json({
        success:true,
        message:"Product deleted successfully"
    })
})
//accessing single product
export const getSingleProduct=handleAysncError(async(req,res,next)=>{
    const product=await Product.findById(req.params.id)
    if(!product){
        return next(new HandleError("Product not found",404))

    }
    res.status(200).json({
        success:true,
        product
    })
})