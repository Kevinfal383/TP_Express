const express = require('express');
const mongoose = require('mongoose');
const Item = require('./models/Produit');

const app = express();
const port = 8080;

app.use(express.json());

mongoose.connect('mongodb://localhost:27017/tp_express')
  .then(() => console.log('Connecté à MongoDB'))
  .catch(err => console.error('Erreur MongoDB :', err));


app.post('/items', async (req, res) => {
  try {
    const { nom, prix } = req.body;
    if (!nom || !prix) {
      return res.status(400).json({ message: "nom et prix sont requis" });
    }

    const newItem = new Item({ nom, prix });
    await newItem.save();

    res.status(201).json({ message: "Item créé avec succès", data: newItem });
  } catch (err) {
    res.status(500).json({ message: "Erreur serveur", error: err.message });
  }
});



app.get('/items', async (req, res) => {
  try {
    const items = await Item.find();
    res.status(200).json({ message: "Liste des items", data: items });
  } catch (err) {
    res.status(500).json({ message: "Erreur serveur", error: err.message });
  }
});



app.get('/items/:id', async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ message: "Item non trouvé" });
    res.status(200).json({ message: "Item trouvé", data: item });
  } catch (err) {
    res.status(500).json({ message: "Erreur serveur", error: err.message });
  }
});



app.put('/items/:id', async (req, res) => {
  try {
    const { nom, prix } = req.body;

    if (!nom || !prix) {
      return res.status(400).json({ message: "nom et prix sont requis" });
    }

    const updated = await Item.findByIdAndUpdate(
      req.params.id,
      { nom, prix },
      { new: true, runValidators: true } 
    );

    if (!updated) return res.status(404).json({ message: "Item non trouvé" });

    res.status(200).json({ message: "Item modifié avec succès", data: updated });
  } catch (err) {
    res.status(500).json({ message: "Erreur serveur", error: err.message });
  }
});



app.delete('/items/:id', async (req, res) => {
  try {
    const deleted = await Item.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Item non trouvé" });
    res.status(200).json({ message: "Item supprimé", data: deleted });
  } catch (err) {
    res.status(500).json({ message: "Erreur serveur", error: err.message });
  }
});


app.all('/{*path}', (req, res) => { 
    res.status(404).json({ message: "Route non trouvée" }); 
});

app.listen(port, () => {
  console.log(`Serveur démarré sur http://localhost:${port}`);
});