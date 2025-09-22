const apiUrl = "https://petstore.swagger.io/v2/pet/findByStatus?status=pending";

fetch(apiUrl)
    .then(response => response.json())
    .then(pets => {
        let container = document.getElementById("result");

        pets.forEach(pet => {
            let name = pet.name || "Ad məlum deyil";
            let price = pet.price || "Qiymət məlum deyil";
            let p = document.createElement("p");
            p.textContent = `${name} məhsulunun qiyməti ${price} qədərdir.`;
            container.appendChild(p);
        });
    })


let transaction = {
    from: "Sam Stone",
    to: "Joaquin Phoenix",
    amount: 200
};

fetch("https://acb-api.algoritmika.org/api/transaction", {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify(transaction)
})
