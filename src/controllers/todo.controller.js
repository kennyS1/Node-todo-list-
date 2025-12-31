async function create(req, res, next) {
  res.json({ msg: 'create todo - 暂未实现' })
}

async function list(req, res, next) {
  res.json({ msg: 'list todos - 暂未实现' })
}

async function update(req, res, next) {
  res.json({ msg: 'update todo - 暂未实现' })
}

async function remove(req, res, next) {
  res.json({ msg: 'delete todo - 暂未实现' })
}

module.exports = {
  create,
  list,
  update,
  remove
}
