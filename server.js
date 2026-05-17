const { pedidos, clientes } = require("./db");
const {
  filtrarAprovados,
  calcularTotais,
  loteValido,
  buscarPedidoPorId,
} = require("./processador");
const { gerarRelatorio } = require("./relatorio");

console.log("Servidor rodando na porta 3000");

console.log(filtrarAprovados(pedidos));

console.log(calcularTotais(pedidos));

console.log(loteValido(pedidos));

console.log(buscarPedidoPorId(pedidos, 2));

gerarRelatorio(pedidos, clientes, (relatorio) => {
  console.log(JSON.stringify(relatorio, null, 2));
});
