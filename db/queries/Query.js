const pool = require("../pool");

class Query {
  #currentQuery = "";
  #selectedColumns = "";

  get selectedColumns() {
    return this.#selectedColumns;
  }

  get currentQuery() {
    return this.#currentQuery;
  }

  static convertToArray(val) {
    return [val].flat();
  }

  #resetQuery() {
    this.#currentQuery = "";
  }

  #joinQuery(newQuery) {
    this.#currentQuery = `${this.#currentQuery} ${newQuery}`;
  }

  #removeAggFunctions(columns) {
    return columns.filter((col) => !(col.includes("(") || col.includes(")")));
  }

  async run(...vars) {
    const result = (await pool.query(this.#currentQuery, vars)).rows;
    this.#resetQuery();

    return result;
  }

  select(columns, table) {
    columns = Query.convertToArray(columns);
    this.#selectedColumns = columns;

    const sql = `SELECT ${columns.join(", ")} FROM ${table}`;

    this.#joinQuery(sql);
    return this;
  }

  where(condition) {
    // Error handling
    if (!condition) throw new Error("You must supply a condition");

    const sql = `WHERE ${condition}`;

    this.#joinQuery(sql);
    return this;
  }

  limit(num) {
    const sql = `LIMIT ${num}`;

    this.#joinQuery(sql);
    return this;
  }

  join(table, kind = "", onCondition = `${table}_id = ${table}.id`) {
    const sql = `${kind.toUpperCase()} JOIN ${table} ON ${onCondition}`;

    this.#joinQuery(sql);
    return this;
  }

  groupBy(columns = this.#selectedColumns) {
    const cols = this.#removeAggFunctions(columns);
    const sql = `GROUP BY ${cols.join(", ")}`;

    this.#joinQuery(sql);
    return this;
  }

  orderBy(column, { order = "" } = {}) {
    const sql = `ORDER BY ${column} ${order}`;
    this.#joinQuery(sql);
    return this;
  }

  update(columns, table, values = []) {
    columns = Query.convertToArray(columns);
    values = Query.convertToArray(values);
    if (!values.length) values = columns.map((v, i) => `($${i + 1})`);
    if (columns.length !== values.length) {
      throw new Error("Number of columns and values don't match");
    }
    const updateSql = columns
      .map((col, idx) => `${col} = ${values[idx]}`)
      .join(", ");
    const sql = `UPDATE ${table} SET ${updateSql}`;

    this.#joinQuery(sql);
    return this;
  }

  delete(table) {
    const sql = `DELETE FROM ${table}`;
    this.#joinQuery(sql);
    return this;
  }

  insert(columns, table, values = []) {
    columns = Query.convertToArray(columns);
    values &&= Query.convertToArray(values);
    if (!values.length) values = columns.map((v, i) => `($${i + 1})`);
    if (values && columns.length !== values.length) {
      throw new Error("Number of columns and values doesn't match");
    }

    const sql = `INSERT INTO ${table} (${columns.join(", ")}) ${values ? `VALUES (${values.join(", ")})` : ""}`;
    this.#joinQuery(sql);
    return this;
  }

  exist(column, val, table) {
    const sql = `SELECT EXISTS(SELECT 1 FROM ${table} WHERE UPPER(${column}) = UPPER(${val}))`;
    this.#joinQuery(sql);
    return this;
  }

  return(column) {
    const sql = `RETURNING ${column}`;
    this.#joinQuery(sql);
    return this;
  }
}

module.exports = Query;
