
const loader = document.querySelector('.loader');
const displayCategoriesCategories= async () => {
    try{
        loader.classList.remove('d-none');
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    const response = await axios.get(`https://dummyjson.com/products/${id}`);
    document.querySelector('.image img').src = response.data.images[0];
    document.querySelector('.title').textContent = response.data.title;
    document.querySelector('.description').textContent = response.data.description;
    document.querySelector('.price').textContent = response.data.price + '$';
    document.querySelector('.rating').textContent = response.data.rating + '⭐';
    document.querySelector('.stoke').textContent = 'In Stock '+response.data.stock +' ready to be shipped'; 
    loader.classList.add('d-none');
    }catch(error){
        document.querySelector('.error').textContent = error.message;
    }finally{
        
    }
    };

    displayCategoriesCategories();