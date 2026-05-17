const { pedidos } = require("./db");

function filtrarAprovados(pedidos) {
  return pedidos.filter((pedido) => pedido.status === "aprovado");
}

filtrarAprovados(pedidos);

function calcularTotais(pedidos) {
  return pedidos.map((pedido) => {
    const totalPorPedido = pedido.itens.reduce((total, item) => {
      return total + item.qtd * item.preco;
    }, 0);

    return {
      ...pedido,
      total: totalPorPedido,
    };
  });
}

calcularTotais(pedidos);

function loteValido(pedidos) {
  return pedidos
    .filter((pedido) => pedido.status === "aprovado")

    .every((pedido) =>
      pedido.itens.every((item) => item.preco > 0 && item.qtd >= 1),
    );
}

loteValido(pedidos);

loteValido([
  ...pedidos,
  {
    id: 5,
    status: "aprovado",
    itens: [{ produto: "Produto X", preco: 0, qtd: 0 }],
  },
]);

function buscarPedidoPorId(pedidos, id) {
  return pedidos.find((pedido) => pedido.id === id);
}

buscarPedidoPorId(pedidos, 2);

buscarPedidoPorId(pedidos, 99);

module.exports = {
  filtrarAprovados,
  calcularTotais,
  loteValido,
  buscarPedidoPorId,
};
