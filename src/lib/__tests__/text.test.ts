import { readingTime, toKicker, toParagraphs, truncate } from "../text";

describe("truncate", () => {
  it("mantém textos curtos", () => {
    expect(truncate("curto", 10)).toBe("curto");
  });

  it("corta sem partir palavras", () => {
    expect(truncate("uma frase bem comprida para cortar", 20)).toBe(
      "uma frase bem…"
    );
  });
});

describe("toParagraphs", () => {
  it("separa por quebra de linha e ignora vazios", () => {
    expect(toParagraphs("a\n\nb \n c")).toEqual(["a", "b", "c"]);
  });
});

describe("toKicker", () => {
  it("usa as primeiras palavras sem pontuação final", () => {
    expect(toKicker("Officia benigne. Patria pauci")).toBe("Officia benigne");
  });
});

describe("readingTime", () => {
  it("tem no mínimo 1 minuto", () => {
    expect(readingTime("poucas palavras")).toBe(1);
  });

  it("calcula ~200 palavras por minuto", () => {
    expect(readingTime(Array(600).fill("palavra").join(" "))).toBe(3);
  });
});
