const { pedidos, clientes } = require("./db");

function gerarRelatorio(pedidos, clientes, onConcluido) {
  const pedidosAprovados = pedidos.filter(
    (pedido) => pedido.status === "aprovado",
  );
  const pedidosFormatados = pedidosAprovados.map((pedido) => {
    const cliente = clientes[pedido.clienteId];
    const total = pedido.itens.reduce(
      (soma, item) => soma + item.preco * item.qtd,
      0,
    );
    return {
      id: pedido.id,
      cliente: cliente.nome,
      email: cliente.email,
      vip: cliente.vip,
      total: total,
    };
  });

  const relatorio = {
    totalPedidos: pedidosFormatados.length,
    valorTotal: pedidosFormatados
      .reduce((soma, pedido) => soma + pedido.total, 0)
      .toFixed(2),
    geradoEm: new Date().toISOString(),
    pedidos: pedidosFormatados,
  };

  onConcluido(relatorio);
}

module.exports = { gerarRelatorio };
