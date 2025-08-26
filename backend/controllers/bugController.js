let bugs = []; // temporary in-memory storage

exports.getBugs = (req, res) => {
  res.json(bugs);
};

exports.createBug = (req, res) => {
  const newBug = { _id: Date.now().toString(), title: req.body.title };
  bugs.push(newBug);
  res.status(201).json(newBug);
};

exports.updateBug = (req, res) => {
  const index = bugs.findIndex(b => b._id === req.params.id);
  if (index !== -1) {
    bugs[index] = { ...bugs[index], ...req.body };
    return res.json(bugs[index]);
  }
  res.status(404).json({ error: "Bug not found" });
};

exports.deleteBug = (req, res) => {
  bugs = bugs.filter(b => b._id !== req.params.id);
  res.status(204).end();
};
