const fs = require('fs');
const path = require('path');

module.exports = {
  async handle(req, res) {
    const { name } = req.params;

    const filePath = path.join(__dirname, '../../storage', name);

    fs.unlink(filePath, (err) => {
      if (err) {
        return res.status(500).json({ error: 'Erro ao deletar arquivo' });
      }

      return res.json({ message: 'Arquivo deletado com sucesso' });
    });
  }
};
