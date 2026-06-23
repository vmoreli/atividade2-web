import { Sequelize } from "sequelize";

// SQLite em memória: zero configuração, mas os dados se perdem ao reiniciar
// (por isso o seed roda a cada inicialização).
export const sequelize = new Sequelize({
  dialect: "sqlite",
  storage: ":memory:",
  logging: false,
});
