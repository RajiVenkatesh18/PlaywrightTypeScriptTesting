import { test, expect} from "@playwright/test"
import { login } from '../pages/utils/testData';


test("GET /products",async({request}) => {
const apiUrl = "https://api.practicesoftwaretesting.com";
const response = await request.get(apiUrl +"/products");
const body = await response.json();
expect(response.status()).toBe(200);
expect(body.data.length).toBe(9);

})

test("POST /users/login",async({request}) => {
    const apiUrl = "https://api.practicesoftwaretesting.com";
    const response = await request.post(apiUrl +"/users/login",{
        data:{
            email:login.email,
            password: login.password
        }
    });
    expect(response.status()).toBe(200);
    
    })

    test("GET /product/{id}",async({request}) => {
        const apiUrl = "https://api.practicesoftwaretesting.com";
        const response = await request.get(apiUrl +"/products");
        const productList = await response.json();
        expect(response.status()).toBe(200);
        expect (productList.data.length).toBe(9);
        
       
        const productId  = productList.data[0].id;

        const productResponse = await request.get(`${apiUrl}/products/${productId}`)
        expect(productResponse.status()).toBe(200);
        const product = await productResponse.json();
        expect(product.id).toBe(productId);
        console.log("productId :" + productId);
        })
    