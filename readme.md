the aim of this practice with to be more familiar with fetching a restful api data, and using pagination and filteration to make the data more organised  during my pratice i learnt this:
-fetching data with async and await
-instead of hardcoring to get product based on categories, i used through the url of the product data to get them done(using products/category/)
-for pagination i made use of the limit and skip feature each was given by the database instead of hardcoding it
-how to loop through an object using object.key()
-how to clean up my code using function to avoid repeatation
- when an await function parameter is in default value instead of calling fetchProducts(page = 1, category = null, search) just call fetchProducts(), because showing the default value in the parameter returns the function before even fetching the data