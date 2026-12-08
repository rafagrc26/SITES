
console.log("Site Coxinhas Premium Café carregado!");

const prdotuos = document.querySelectorAll(".produto");

produtos.forEach(produto => {
    produto.addEventListener("mouseenter", () => {
        produtos.forEach((item) => {
            item.classList.remove("produto-destaque");
        });

        produto.classList.add("produto-destaque")
    });
});