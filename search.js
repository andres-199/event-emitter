const API = require("./mock-api");
const EventEmitter = require("node:events");
// To count the matches, call API.countMatches(term) where term is the search term
export default class Search extends EventEmitter {
  async searchCount(term) {
    if (term === undefined) {
      this.emit("SEARCH_ERROR", {
        term: term,
        message: "INVALID_TERM",
      });
    } else {
      this.emit("SEARCH_STARTED", term);
      try {
        const count = await API.countMatches(term);
        this.emit("SEARCH_SUCCESS", {
          term: term,
          count,
        });
      } catch (error) {
        this.emit("SEARCH_ERROR", {
          term: term,
          message: error.message,
        });
      }
    }
  }
}
