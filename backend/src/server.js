import { app } from "./app.js";
import { sequelize } from "./db.js";
import { seedDatabase } from "./seed.js";

const PORTA = 3000;

async function iniciar() {
  try {
    await sequelize.sync();
    await seedDatabase();

    app.listen(PORTA, () => {
      console.log(`Servidor rodando em http://localhost:${PORTA}`);
      console.log(`   Endpoint da API: http://localhost:${PORTA}/api/pocoes`);
    });
  } catch (erro) {
    console.error("Falha ao iniciar o servidor:", erro);
    process.exit(1);
  }
}

iniciar();
