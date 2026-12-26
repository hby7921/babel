const results = [];
for (const C of [
  class {
    #method() {
      return 42;
    }
    read() {
      return this.#method();
    }
  },
]) {
  results.push(new C().read());
}
expect(results).toEqual([42]);

for (
  let value = 1,
    C = class {
      #read() {
        return value;
      }
      read() {
        return this.#read();
      }
    };
  ;
) {
  expect(new C().read()).toBe(1);
  break;
}
