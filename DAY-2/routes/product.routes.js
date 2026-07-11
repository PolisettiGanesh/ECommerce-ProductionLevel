import express from 'express'
const router = express.Router()

router.get('/products', (req, res) => {
    const products = {
        id: 1,
        name: 'hair dresser',
        images: 'some_URL',
    }
    res.status(200).json({
        success: true,
        message: products,
    })
})
router.post('/products',(req,res)=>{
    const new_product=req.body;
    console.log(new_product);
    res.status(200).send({
        success:true,
        message:new_product
    })
})

export default router
