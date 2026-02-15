document.addEventListener('DOMContentLoaded',() => {
    const card = document.querySelectorAll('.cardpricegame');
    const paymentsection = document.getElementById('payment-section');
    const displayitem = document.getElementById('item');
    const displayprice = document.getElementById('price');

    card.forEach(card => {
        card.addEventListener('click',() => {
            const diamond = card.querySelector('.cardprice span:first-child').innerText;
            const price = card.querySelector('.cardprice span:last-child').innerText;

            displayitem.innerText = diamond;
            displayprice.innerText = price;


        });
    });

    document.getElementById('confirem').addEventListener('click' , () => {
        const id = document.getElementById('playerID').value;
        if(id === ''){
            alert('กรุณากรอก ID ');
            return;
            }
        alert('ระบบกำลังพาท่านไปยังหน้าชำระเงิน');
    });




});