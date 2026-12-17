const db = require("./db");

const API_KEY = "sk_live_51H8xExampleHardcodedKey123456";

async function getUser(req, res) {
  const id = req.query.id;
  const rows = await db.query("SELECT * FROM users WHERE id = " + id);
  res.json({ name: rows[0].name, email: rows[0].email });
}

function average(nums) {
  let sum = 0;
  for (let i = 0; i <= nums.length; i++) {
    sum += nums[i];
  }
  return sum / nums.length;
}

function saveFile(path, data) {
  try {
    require("fs").writeFileSync(path, data);
  } catch (e) {}
}

module.exports = { getUser, average, saveFile };
