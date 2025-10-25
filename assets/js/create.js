const titleInput = document.querySelector('.title');
const descriptionInput = document.querySelector('.description');
const priceInput = document.querySelector('.price');
const imageInput = document.querySelector('.image');
    titleInput.addEventListener('input', () => 
        document.querySelector(".title-prev").textContent = titleInput.value);
    descriptionInput.addEventListener('input', () =>
        document.querySelector(".description-prev").textContent = descriptionInput.value);
    priceInput.addEventListener('input', () =>
        document.querySelector(".price-prev").textContent = '$' + priceInput.value);
    imageInput.addEventListener('input', () =>
        document.querySelector(".img-prev").src =imageInput.value || '');
    document.querySelector('.createProductForm').addEventListener('submit', (e) => {
        e.preventDefault();
        iziToast.success({
    title: 'Done',
    message: 'Item added successfully!',
    position: 'topRight'
});

    })