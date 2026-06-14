const fs = require('fs');

const DB_FILE = './data.json';

// Initialise la base de données si elle n'existe pas
if (!fs.existsSync(DB_FILE)) {
  fs.writeFileSync(DB_FILE, JSON.stringify({ tables: {} }));
}

// Charge la base de données
function loadDB() {
  return JSON.parse(fs.readFileSync(DB_FILE, 'utf-8'));
}

// Sauvegarde la base de données
function saveDB(db) {
  fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2));
}

// CREATE TABLE
function createTable(tableName) {
  const db = loadDB();
  if (db.tables[tableName]) {
    console.log(`Table "${tableName}" existe déjà.`);
    return;
  }
  db.tables[tableName] = [];
  saveDB(db);
  console.log(`✅ Table "${tableName}" créée.`);
}

// INSERT
function insert(tableName, record) {
  const db = loadDB();
  if (!db.tables[tableName]) {
    console.log(`❌ Table "${tableName}" introuvable.`);
    return;
  }
  record.id = Date.now();
  db.tables[tableName].push(record);
  saveDB(db);
  console.log(`✅ Enregistrement ajouté :`, record);
}

// SELECT
function select(tableName) {
  const db = loadDB();
  if (!db.tables[tableName]) {
    console.log(`❌ Table "${tableName}" introuvable.`);
    return;
  }
  console.log(`📋 Table "${tableName}" :`, db.tables[tableName]);
  return db.tables[tableName];
}

// DELETE
function deleteRecord(tableName, id) {
  const db = loadDB();
  if (!db.tables[tableName]) {
    console.log(`❌ Table "${tableName}" introuvable.`);
    return;
  }
  db.tables[tableName] = db.tables[tableName].filter(r => r.id !== id);
  saveDB(db);
  console.log(`✅ Enregistrement ${id} supprimé.`);
}


// Test DELETE
const users = select('utilisateurs');
const premierUser = users[0];
deleteRecord('utilisateurs', premierUser.id);
select('utilisateurs');

// UPDATE
function update(tableName, id, newData) {
  const db = loadDB();
  if (!db.tables[tableName]) {
    console.log(`❌ Table "${tableName}" introuvable.`);
    return;
  }
  db.tables[tableName] = db.tables[tableName].map(record => {
    if (record.id === id) {
      return { ...record, ...newData };
    }
    return record;
  });
  saveDB(db);
  console.log(`✅ Enregistrement ${id} mis à jour.`);
}

// Test UPDATE
const usersAvantUpdate = select('utilisateurs');
const deuxiemeUser = usersAvantUpdate[0];
update('utilisateurs', deuxiemeUser.id, { role: 'superadmin' });
select('utilisateurs');

// TEST DE LA BASE DE DONNÉES
console.log('\n🗄️  Test de notre Database from scratch\n');

createTable('utilisateurs');

insert('utilisateurs', { nom: 'Ibrahima', role: 'dev' });
insert('utilisateurs', { nom: 'Aissa', role: 'admin' });
insert('utilisateurs', { nom: 'Malick', role: 'user' });

select('utilisateurs');